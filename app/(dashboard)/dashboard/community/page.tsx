"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import {
  MessageSquare,
  Megaphone,
  Heart,
  Loader2,
  Calendar,
  Compass,
  BookOpen,
  Filter,
} from "lucide-react";
import { toast } from "sonner";
import { Role } from "@/types/auth";
import { usePageTitle } from "@/context/PageTitleContext";
import { CommunityFeedSkeleton } from "@/components/ui/Skeleton";

interface StudentPost {
  id: string;
  courseId: string;
  title: string;
  content: string;
  type: "ANNOUNCEMENT" | "POST";
  createdAt: string;
  updatedAt: string;
  course: {
    id: string;
    title: string;
    thumbnailUrl: string | null;
  };
  author: {
    id: string;
    name: string;
    profileImage: string | null;
    role: string;
  };
  likesCount: number;
  isLiked: boolean;
}

export default function StudentCommunityFeedPage() {
  usePageTitle("Enrolled Course Community Feed");

  const [posts, setPosts] = useState<StudentPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>("ALL");

  const fetchStudentFeed = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await axios.get<{ data: { posts: StudentPost[] } }>("/api/community/student/feed");
      if (res.data?.data?.posts) {
        setPosts(res.data.data.posts);
      }
    } catch {
      toast.error("Failed to load community feed");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudentFeed();
  }, [fetchStudentFeed]);

  const handleToggleLike = async (postId: string) => {
    // Optimistic UI update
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
      await fetchStudentFeed();
      toast.error(err.response?.data?.message || "Failed to update like status");
    }
  };

  // Get unique enrolled courses for filtering dropdown
  const uniqueCourses = Array.from(
    new Map(posts.map((p) => [p.course.id, p.course])).values()
  );

  const filteredPosts =
    selectedCourseFilter === "ALL"
      ? posts
      : posts.filter((p) => p.course.id === selectedCourseFilter);

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto pb-16">
        <CommunityFeedSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Page Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Community Feed</h1>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Official announcements and instructor updates from your enrolled courses.
            </p>
          </div>
        </div>

        {/* Filter Dropdown */}
        {uniqueCourses.length > 0 && (
          <div className="w-full sm:w-64 shrink-0 flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedCourseFilter}
              onChange={(e) => setSelectedCourseFilter(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            >
              <option value="ALL">All Enrolled Courses ({posts.length})</option>
              {uniqueCourses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Feed List */}
      {filteredPosts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center max-w-md mx-auto space-y-4 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto border border-purple-100">
            <MessageSquare className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-900">No Community Updates</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              There are no announcements or updates posted yet in your enrolled courses.
            </p>
          </div>
          <Link
            href="/dashboard/courses"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all"
          >
            <Compass className="w-4 h-4" /> Explore More Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => {
            const isAnnouncement = post.type === "ANNOUNCEMENT";

            return (
              <div
                key={post.id}
                className={`rounded-3xl p-6 transition-all duration-200 space-y-4 border ${
                  isAnnouncement
                    ? "bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-white border-amber-200 shadow-sm"
                    : "bg-white border-slate-200/90 shadow-xs hover:shadow-md"
                }`}
              >
                {/* Course Header Banner */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100/80">
                  <Link
                    href={`/dashboard/courses/${post.course.id}`}
                    className="flex items-center gap-2.5 group min-w-0"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 relative overflow-hidden shrink-0 border border-slate-200">
                      {post.course.thumbnailUrl ? (
                        <Image
                          src={post.course.thumbnailUrl}
                          alt={post.course.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="w-full h-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                          <BookOpen className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <span className="text-xs font-black text-slate-900 group-hover:text-purple-600 transition-colors truncate">
                      {post.course.title}
                    </span>
                  </Link>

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

                {/* Author Info & Date */}
                <div className="flex items-center gap-3">
                  {post.author.profileImage ? (
                    <div className="relative w-9 h-9 rounded-full overflow-hidden border border-purple-200 shrink-0 shadow-2xs">
                      <Image
                        src={post.author.profileImage}
                        alt={post.author.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                      {post.author.name ? post.author.name.charAt(0).toUpperCase() : "C"}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-extrabold text-slate-900">{post.author.name}</h4>
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                        {post.author.role === Role.ADMIN
                          ? "Admin"
                          : post.author.role === Role.CREATOR
                          ? "Instructor"
                          : "Student"}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3 text-slate-400" /> {new Date(post.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                </div>

                {/* Post Title & Content Body */}
                <div className="space-y-1.5 pt-1">
                  <h3 className="text-base font-black text-slate-900 tracking-tight leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                    {post.content}
                  </p>
                </div>

                {/* Footer: Like Button */}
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
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
