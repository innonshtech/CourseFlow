"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import axios from "axios";
import {
  MessageSquare,
  Megaphone,
  Heart,
  Trash2,
  Lock,
  PlusCircle,
  Loader2,
  CheckCircle2,
  Calendar,
  User,
  Sparkles,
  AlertCircle,
  Edit2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { Button } from "@/components/ui/Button";
import { CommunityFeedSkeleton } from "@/components/ui/Skeleton";

interface CommunityPost {
  id: string;
  courseId: string;
  title: string;
  content: string;
  type: "ANNOUNCEMENT" | "POST";
  createdAt: string;
  updatedAt: string;
  author: {
    id: string;
    name: string;
    profileImage: string | null;
    role: string;
  };
  likesCount: number;
  isLiked: boolean;
}

interface CourseCommunityProps {
  courseId: string;
  isEnrolled?: boolean;
  isCreator?: boolean;
}

export function CourseCommunity({ courseId, isEnrolled = false, isCreator = false }: CourseCommunityProps) {
  const { user } = useAuth();
  const isAdmin = user?.role === Role.ADMIN;

  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [accessMessage, setAccessMessage] = useState("");
  const [canCreatePost, setCanCreatePost] = useState(false);

  // New Post Form State
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newType, setNewType] = useState<"ANNOUNCEMENT" | "POST">("POST");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Edit Post State
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editType, setEditType] = useState<"ANNOUNCEMENT" | "POST">("POST");
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const handleStartEdit = (post: CommunityPost) => {
    setEditingPostId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
    setEditType(post.type);
  };

  const handleSaveEdit = async (postId: string) => {
    if (!editTitle.trim() || !editContent.trim()) {
      toast.error("Please provide both a title and content.");
      return;
    }

    setIsSavingEdit(true);
    try {
      const res = await axios.put<{ data: CommunityPost }>(`/api/community/posts/${postId}`, {
        title: editTitle.trim(),
        content: editContent.trim(),
        type: editType,
      });

      toast.success("Post updated successfully!");
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, ...res.data.data } : p))
      );
      setEditingPostId(null);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update post.");
    } finally {
      setIsSavingEdit(false);
    }
  };

  const fetchCommunity = useCallback(async () => {
    setIsLoading(true);
    setAccessDenied(false);
    try {
      const res = await axios.get<{
        data: {
          posts: CommunityPost[];
          permissions: { canCreatePost: boolean; canDeleteAnyPost: boolean };
        };
      }>(`/api/courses/${courseId}/community`);

      if (res.data?.data) {
        setPosts(res.data.data.posts);
        setCanCreatePost(res.data.data.permissions?.canCreatePost || false);
      }
    } catch (err: any) {
      if (err.response?.status === 403) {
        setAccessDenied(true);
        setAccessMessage(err.response.data?.message || "You must be enrolled in this course to access the community.");
      } else {
        toast.error("Failed to load course community posts");
      }
    } finally {
      setIsLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchCommunity();
  }, [fetchCommunity]);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      toast.error("Please provide both a title and content for the post.");
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(`/api/courses/${courseId}/community`, {
        title: newTitle.trim(),
        content: newContent.trim(),
        type: newType,
      });

      toast.success(
        newType === "ANNOUNCEMENT" ? "Announcement Published!" : "Community Post Created!"
      );
      setNewTitle("");
      setNewContent("");
      setNewType("POST");
      setIsCreating(false);
      await fetchCommunity();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to create post.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleLike = async (postId: string) => {
    // Optimistic update
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const nextIsLiked = !p.isLiked;
          return {
            ...p,
            isLiked: nextIsLiked,
            likesCount: nextIsLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1),
          };
        }
        return p;
      })
    );

    try {
      const res = await axios.post<{ data: { isLiked: boolean; likesCount: number } }>(
        `/api/community/posts/${postId}/like`
      );
      if (res.data?.data) {
        setPosts((prev) =>
          prev.map((p) => (p.id === postId ? { ...p, ...res.data.data } : p))
        );
      }
    } catch (err: any) {
      // Rollback on error
      await fetchCommunity();
      toast.error(err.response?.data?.message || "Failed to update like status");
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (!confirm("Are you sure you want to delete this community post?")) return;

    setDeletingId(postId);
    try {
      await axios.delete(`/api/community/posts/${postId}`);
      toast.success("Post deleted successfully");
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to delete post");
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return <CommunityFeedSkeleton />;
  }

  if (accessDenied) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto space-y-4 shadow-sm my-6">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto shadow-2xs">
          <Lock className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-lg font-extrabold text-slate-900">Enrolled Students Only</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            {accessMessage}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ── Community Header Banner ────────────────────────────────────────── */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-slate-900 tracking-tight">Course Community Feed</h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-700 border border-indigo-200">
                {posts.length} {posts.length === 1 ? "Post" : "Posts"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Instructor announcements, updates, and community discussions.
            </p>
          </div>
        </div>

        {/* Create Post Toggle Button (Only for Creator or Admin) */}
        {(canCreatePost || isCreator || isAdmin) && (
          <button
            type="button"
            onClick={() => setIsCreating((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold rounded-2xl transition-all shadow-xs shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" /> {isCreating ? "Cancel Post" : "Create New Post"}
          </button>
        )}
      </div>

      {/* ── Creator / Admin New Post Form ──────────────────────────────────── */}
      {isCreating && (canCreatePost || isCreator || isAdmin) && (
        <form
          onSubmit={handleCreatePost}
          className="bg-white p-6 rounded-3xl border-2 border-indigo-200 shadow-lg space-y-4 animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" /> Create Announcement or Post
            </h3>
            <span className="text-xs text-slate-400 font-medium">Instructor Dashboard</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Post Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Enter title (e.g., Module 3 Released or Live Q&A Notice)..."
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Post Type <span className="text-red-500">*</span>
              </label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as "ANNOUNCEMENT" | "POST")}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="ANNOUNCEMENT">📢 Announcement (Pinned at top)</option>
                <option value="POST">💬 Community Post</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Content / Message <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Write announcement details or discussion message for enrolled students..."
              className="w-full p-3.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium placeholder:text-slate-400"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !newTitle.trim() || !newContent.trim()}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-extrabold rounded-xl transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Publishing...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Publish Post
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* ── Community Posts Feed List ──────────────────────────────────────── */}
      {posts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center max-w-md mx-auto space-y-3 shadow-xs">
          <MessageSquare className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No Posts Yet</h3>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            The instructor has not posted any announcements or community updates for this course yet. Check back soon!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => {
            const isAnnouncement = post.type === "ANNOUNCEMENT";
            const canDelete = isAdmin || (user && user.id === post.author.id) || isCreator;

            return (
              <div
                key={post.id}
                className={`rounded-3xl p-6 transition-all duration-200 space-y-4 border ${
                  isAnnouncement
                    ? "bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-white border-amber-200 shadow-sm"
                    : "bg-white border-slate-200/90 shadow-xs hover:shadow-md"
                }`}
              >
                {/* Header: Author Photo, Name, Type Badge, Date */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {post.author.profileImage ? (
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border border-purple-200 shrink-0 shadow-2xs">
                        <Image
                          src={post.author.profileImage}
                          alt={post.author.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                        {post.author.name ? post.author.name.charAt(0).toUpperCase() : "C"}
                      </div>
                    )}

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-extrabold text-slate-900">{post.author.name}</h4>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                          {post.author.role === Role.ADMIN
                            ? "Admin"
                            : post.author.role === Role.CREATOR
                            ? "Instructor"
                            : "Student"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3 text-slate-400" /> {new Date(post.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </p>
                    </div>
                  </div>

                  {/* Post Type Badge */}
                  <div>
                    {isAnnouncement ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-300 shadow-2xs">
                        <Megaphone className="w-3.5 h-3.5 text-amber-600" /> Announcement
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs">
                        <MessageSquare className="w-3.5 h-3.5 text-indigo-600" /> Update
                      </span>
                    )}
                  </div>
                </div>

                {/* Post Title & Content Body vs Edit Form */}
                {editingPostId === post.id ? (
                  <div className="space-y-3 p-4 bg-slate-50 border border-indigo-200 rounded-2xl">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <Edit2 className="w-3.5 h-3.5 text-indigo-600" /> Edit Announcement / Update
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditingPostId(null)}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          placeholder="Edit title..."
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <select
                          value={editType}
                          onChange={(e) => setEditType(e.target.value as "ANNOUNCEMENT" | "POST")}
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="ANNOUNCEMENT">📢 Announcement</option>
                          <option value="POST">💬 Update</option>
                        </select>
                      </div>
                    </div>

                    <textarea
                      rows={3}
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      placeholder="Edit message content..."
                      className="w-full p-3 text-xs bg-white border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingPostId(null)}
                        className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={isSavingEdit || !editTitle.trim() || !editContent.trim()}
                        onClick={() => handleSaveEdit(post.id)}
                        className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-extrabold rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs"
                      >
                        {isSavingEdit ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Save Changes
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 pt-1">
                    <h3 className="text-base font-black text-slate-900 tracking-tight leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                      {post.content}
                    </p>
                  </div>
                )}

                {/* Footer: Like Button & Creator Controls (Edit/Delete) */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <button
                    type="button"
                    onClick={() => handleToggleLike(post.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                      post.isLiked
                        ? "bg-rose-50 text-rose-700 border-rose-200 shadow-2xs"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        post.isLiked ? "fill-rose-500 text-rose-500" : "text-slate-400"
                      }`}
                    />
                    <span>{post.likesCount} {post.likesCount === 1 ? "Like" : "Likes"}</span>
                  </button>

                  {canDelete && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(post)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"
                        title="Edit Post"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        disabled={deletingId === post.id}
                        onClick={() => handleDeletePost(post.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        title="Delete Post"
                      >
                        {deletingId === post.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
