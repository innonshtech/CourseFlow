"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Globe,
  Trash2,
  Loader2,
  AlertTriangle,
  Star,
  Users,
  Clock,
  Layers,
  Eye,
  X,
  CheckCircle2,
  PlayCircle,
  FileText,
  Download,
  Info,
  ShieldCheck,
  Filter,
  ArrowUpDown,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { adminDashboardClientService } from "@/services/admin-dashboard";
import { formatPrice } from "@/utils/currency";
import { Button } from "@/components/ui/Button";

interface LessonRecord {
  id: string;
  title: string;
  description?: string | null;
  videoUrl: string;
  pdfUrl?: string | null;
  duration?: number | null;
  order: number;
  isPreview?: boolean;
  isPublished?: boolean;
  createdAt: string;
}

interface ReviewRecord {
  id: string;
  rating: number;
  comment?: string | null;
  createdAt: string;
  user: {
    name: string;
    profileImage?: string | null;
  };
}

export function AdminCoursesTable() {
  const [courses, setCourses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [sortOption, setSortOption] = useState("latest");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [deletingCourse, setDeletingCourse] = useState<any | null>(null);

  // Pagination State (8 items per page)
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCourses, setTotalCourses] = useState(0);

  // Admin Read-Only Inspection Modal State
  const [viewingCourseId, setViewingCourseId] = useState<string | null>(null);
  const [fullCourseDetails, setFullCourseDetails] = useState<any | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [activeTab, setActiveTab] = useState<"OVERVIEW" | "LESSON_PLAYER">("OVERVIEW");
  const [activeLesson, setActiveLesson] = useState<LessonRecord | null>(null);

  // Load categories list for filter dropdown
  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await adminDashboardClientService.getCategories();
        if (res.data) {
          setCategories(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    }
    loadCategories();
  }, []);

  // Reset to page 1 automatically when filter, search, or sorting options change
  useEffect(() => {
    setPage(1);
  }, [statusFilter, categoryFilter, search, sortOption]);

  const fetchCourses = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await adminDashboardClientService.getCourses({
        status: statusFilter,
        categoryId: categoryFilter,
        search,
        sort: sortOption,
        page,
        limit: 8,
      });
      if (res.data?.courses) {
        setCourses(res.data.courses);
        setTotalPages(res.data.totalPages || 1);
        setTotalCourses(res.data.total || 0);
      }
    } catch (error) {
      console.error("Failed to load courses", error);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, categoryFilter, search, sortOption, page]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleOpenInspection = async (courseId: string) => {
    setViewingCourseId(courseId);
    setIsLoadingDetails(true);
    setActiveTab("OVERVIEW");
    setActiveLesson(null);

    try {
      const res = await adminDashboardClientService.getCourseDetails(courseId);
      if (res.data) {
        setFullCourseDetails(res.data);
        if (res.data.lessons && res.data.lessons.length > 0) {
          setActiveLesson(res.data.lessons[0]);
        }
      }
    } catch (error) {
      alert("Failed to load course details for inspection.");
      setViewingCourseId(null);
    } finally {
      setIsLoadingDetails(false);
    }
  };

  const handleTogglePublish = async (courseId: string, currentStatus: boolean) => {
    setActionId(courseId);
    try {
      await adminDashboardClientService.toggleCoursePublish(courseId, !currentStatus);
      await fetchCourses();
      if (fullCourseDetails?.id === courseId) {
        setFullCourseDetails((prev: any) => (prev ? { ...prev, isPublished: !currentStatus } : null));
      }
    } catch (error) {
      alert("Failed to update course status");
    } finally {
      setActionId(null);
    }
  };

  const handleDeleteCourse = async () => {
    if (!deletingCourse) return;
    setActionId(deletingCourse.id);
    try {
      await adminDashboardClientService.deleteCourse(deletingCourse.id);
      setDeletingCourse(null);
      if (viewingCourseId === deletingCourse.id) {
        setViewingCourseId(null);
        setFullCourseDetails(null);
      }
      await fetchCourses();
    } catch (error) {
      alert("Failed to delete course");
    } finally {
      setActionId(null);
    }
  };

  // Video player helper for inspection mode
  const renderVideoPlayer = (url: string) => {
    if (!url) {
      return (
        <div className="w-full aspect-video bg-slate-900 rounded-2xl flex items-center justify-center text-slate-400 text-xs">
          No video URL available for this lesson.
        </div>
      );
    }

    const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (ytMatch && ytMatch[1]) {
      return (
        <iframe
          src={`https://www.youtube.com/embed/${ytMatch[1]}?autoplay=0`}
          className="w-full aspect-video rounded-2xl border border-slate-800 shadow-md"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title="Admin Lesson Video Inspection"
        />
      );
    }

    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return (
        <iframe
          src={`https://player.vimeo.com/video/${vimeoMatch[1]}`}
          className="w-full aspect-video rounded-2xl border border-slate-800 shadow-md"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Admin Lesson Video Inspection"
        />
      );
    }

    return (
      <video
        src={url}
        controls
        controlsList="nodownload"
        className="w-full aspect-video bg-black rounded-2xl border border-slate-800 shadow-md object-contain"
      />
    );
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* -- Top Header & Title -- */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 shadow-2xs">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Course Catalog Management & Moderation
            </h1>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Inspect submitted courses, review syllabus lessons, monitor student enrollments, and toggle course publications.
            </p>
          </div>
        </div>

        {/* Search input */}
        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search course title, creator name, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
            />
          </div>
        </div>
      </div>

      {/* -- Controls Toolbar (Filters & Sorting) -- */}
      <div className="bg-white p-4 px-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-slate-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5 mr-1">
            <Filter className="w-3.5 h-3.5" /> Filters:
          </span>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All Statuses (Published & Pending)</option>
            <option value="PUBLISHED">Published Only</option>
            <option value="PENDING">Pending Approval Only</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-400 uppercase tracking-wider text-[11px] flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5" /> Sort By:
          </span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="latest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="rating">Highest Rating</option>
            <option value="students">Most Enrolled Students</option>
          </select>
        </div>
      </div>

      {/* -- SPACIOUS MANAGEMENT CARDS LIST -- */}
      {isLoading ? (
        <div className="py-28 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Loading platform course catalog...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center max-w-md mx-auto space-y-3 shadow-xs">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No Courses Found</h3>
          <p className="text-xs text-slate-500">No courses match your active search, category, or status filter.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {courses.map((c) => {
            const enrolledCount = c.totalStudents ?? c.enrolledStudentsCount ?? c._count?.enrollments ?? 0;
            const reviewsCount = c.totalReviews ?? c._count?.reviews ?? 0;
            const lessonsCount = c.totalLessons ?? c._count?.lessons ?? 0;
            const rating = c.averageRating ? c.averageRating.toFixed(1) : "0.0";

            return (
              <div
                key={c.id}
                className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col space-y-6"
              >
                {/* Main Card Body (Left, Center, Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* -- LEFT SECTION (6 Cols): Large Thumbnail, Title, Description, Creator -- */}
                  <div className="lg:col-span-6 flex flex-col sm:flex-row items-start gap-5">
                    <div className="relative w-full sm:w-44 h-32 rounded-2xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200 shadow-2xs">
                      {c.thumbnailUrl ? (
                        <Image src={c.thumbnailUrl} alt={c.title} fill className="object-cover" unoptimized />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold">
                          <BookOpen className="w-8 h-8" />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 flex-1 min-w-0">
                      <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-1">
                        {c.title}
                      </h3>

                      {c.description && (
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-medium">
                          {c.description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 pt-1">
                        <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 font-extrabold text-[10px] flex items-center justify-center border border-purple-200 shrink-0">
                          {c.creator?.name ? c.creator.name.charAt(0).toUpperCase() : "C"}
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-slate-900 block text-xs truncate">
                            {c.creator?.name || "Unknown Creator"}
                          </span>
                          <span className="text-[10px] text-slate-400 block truncate">{c.creator?.email}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* -- CENTER SECTION (3 Cols): Category, Price, Lessons, Duration -- */}
                  <div className="lg:col-span-3 space-y-3 bg-slate-50/70 p-4 rounded-2xl border border-slate-100 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Category</span>
                      <span className="px-2.5 py-0.5 text-[10px] font-bold bg-white text-slate-700 rounded-md border border-slate-200 shadow-2xs">
                        {c.category?.name || "Uncategorized"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pricing</span>
                      <span className="font-extrabold text-slate-900 text-xs">
                        {formatPrice(c.discountPrice ?? c.price)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Syllabus</span>
                      <span className="font-bold text-slate-700 flex items-center gap-1 text-xs">
                        <Layers className="w-3.5 h-3.5 text-indigo-600" /> {lessonsCount} Lessons {c.duration ? `(${c.duration})` : ""}
                      </span>
                    </div>
                  </div>

                  {/* -- RIGHT SECTION (3 Cols): Students, Rating, Reviews, Status Badge -- */}
                  <div className="lg:col-span-3 space-y-3 bg-slate-50/70 p-4 rounded-2xl border border-slate-100 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Enrolled Students</span>
                      <span className="font-extrabold text-slate-900 flex items-center gap-1.5 text-xs">
                        <Users className="w-3.5 h-3.5 text-indigo-600" /> {enrolledCount}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rating & Reviews</span>
                      <span className="font-bold text-slate-900 flex items-center gap-1 text-xs">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {rating} ({reviewsCount})
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</span>
                      {c.isPublished ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200">
                          <Clock className="w-3.5 h-3.5" /> Pending Approval
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* -- BOTTOM ACTION TOOLBAR -- */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="text-[11px] text-slate-400 font-medium">
                    Created on {new Date(c.createdAt).toLocaleDateString()}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenInspection(c.id)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold text-xs rounded-xl transition-colors border border-indigo-100 shadow-2xs"
                    >
                      <Eye className="w-4 h-4 text-indigo-600" /> Inspect Course & Syllabus
                    </button>

                    <button
                      type="button"
                      disabled={actionId === c.id}
                      onClick={() => handleTogglePublish(c.id, c.isPublished)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2 px-4 text-xs font-extrabold rounded-xl transition-colors shadow-2xs ${
                        c.isPublished
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white"
                      }`}
                    >
                      {actionId === c.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : c.isPublished ? (
                        "Unpublish / Reject"
                      ) : (
                        "Approve & Publish"
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={actionId === c.id}
                      onClick={() => setDeletingCourse(c)}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors border border-transparent hover:border-red-100"
                      title="Delete Course"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* -- PAGINATION CONTROLS -- */}
      {!isLoading && totalCourses > 0 && (
        <div className="bg-white p-4 px-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-medium text-slate-600">
          <div>
            Showing{" "}
            <span className="font-extrabold text-slate-900">
              {Math.min((page - 1) * 8 + 1, totalCourses)}
            </span>{" "}
            to{" "}
            <span className="font-extrabold text-slate-900">
              {Math.min(page * 8, totalCourses)}
            </span>{" "}
            of <span className="font-extrabold text-slate-900">{totalCourses}</span> courses
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-700 font-bold transition-colors shadow-2xs cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            {/* Page number buttons */}
            <div className="flex items-center gap-1 px-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-xl font-bold text-xs transition-colors flex items-center justify-center cursor-pointer ${
                    p === page
                      ? "bg-slate-900 text-white shadow-2xs"
                      : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-700 font-bold transition-colors shadow-2xs cursor-pointer disabled:cursor-not-allowed"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* -- ADMIN READ-ONLY INSPECTION DRAWER / MODAL -- */}
      {viewingCourseId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 px-6 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/30 border border-indigo-400/40 text-indigo-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold text-white tracking-tight">
                      Admin Course Inspection
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                      Read-Only Mode
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Inspect complete course details, video lessons, and notes without enrolling.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setViewingCourseId(null);
                  setFullCourseDetails(null);
                }}
                className="p-2 rounded-full text-slate-400 hover:bg-slate-800 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isLoadingDetails ? (
              <div className="py-32 text-center space-y-3">
                <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
                <p className="text-xs font-bold text-slate-600">Fetching complete course inspection data...</p>
              </div>
            ) : fullCourseDetails ? (
              <>
                {/* Mode Selector Tabs */}
                <div className="bg-slate-100/80 px-6 pt-3 border-b border-slate-200 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab("OVERVIEW")}
                      className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 ${
                        activeTab === "OVERVIEW"
                          ? "bg-white text-slate-900 border-indigo-600 shadow-xs"
                          : "text-slate-500 border-transparent hover:text-slate-800"
                      }`}
                    >
                      <Info className="w-3.5 h-3.5 inline mr-1.5" /> Overview & Metadata
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("LESSON_PLAYER")}
                      className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 ${
                        activeTab === "LESSON_PLAYER"
                          ? "bg-white text-slate-900 border-indigo-600 shadow-xs"
                          : "text-slate-500 border-transparent hover:text-slate-800"
                      }`}
                    >
                      <PlayCircle className="w-3.5 h-3.5 inline mr-1.5 text-indigo-600" /> Lesson & Video Inspector ({fullCourseDetails.lessons?.length || 0})
                    </button>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 text-xs">
                    <span className="font-bold text-slate-900">
                      {formatPrice(fullCourseDetails.discountPrice ?? fullCourseDetails.price)}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        fullCourseDetails.isPublished
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}
                    >
                      {fullCourseDetails.isPublished ? "Published" : "Pending Approval"}
                    </span>
                  </div>
                </div>

                {/* Modal Body Content */}
                <div className="p-6 overflow-y-auto flex-1 space-y-6">
                  {activeTab === "OVERVIEW" ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Left 2 Cols: Main Info */}
                      <div className="md:col-span-2 space-y-6">
                        {/* Course Banner */}
                        <div className="flex flex-col sm:flex-row gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          <div className="relative w-full sm:w-44 h-28 rounded-xl bg-slate-200 overflow-hidden shrink-0 border border-slate-200 shadow-xs">
                            {fullCourseDetails.thumbnailUrl ? (
                              <Image src={fullCourseDetails.thumbnailUrl} alt={fullCourseDetails.title} fill className="object-cover" unoptimized />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold">
                                <BookOpen className="w-6 h-6" />
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 leading-snug">{fullCourseDetails.title}</h2>
                            <p className="text-xs text-slate-500 font-medium">Category: {fullCourseDetails.category?.name}</p>
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100">
                                Level: {fullCourseDetails.level || "BEGINNER"}
                              </span>
                              <span className="px-2.5 py-0.5 text-[10px] font-bold bg-slate-200 text-slate-700 rounded-md">
                                Language: {fullCourseDetails.language || "English"}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2">Course Description</h4>
                          <p className="text-xs text-slate-600 bg-slate-50/70 p-4 rounded-2xl border border-slate-100 leading-relaxed whitespace-pre-line">
                            {fullCourseDetails.description || "No course description provided by creator."}
                          </p>
                        </div>

                        {/* Student Reviews Inspection */}
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                            <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Reviews Breakdown ({fullCourseDetails.reviews?.length || 0})
                          </h4>

                          {!fullCourseDetails.reviews || fullCourseDetails.reviews.length === 0 ? (
                            <p className="text-xs text-slate-400 bg-slate-50 p-4 rounded-xl text-center border border-slate-100">
                              No student reviews submitted for this course yet.
                            </p>
                          ) : (
                            <div className="space-y-2.5">
                              {fullCourseDetails.reviews.map((r: ReviewRecord) => (
                                <div key={r.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5 text-xs">
                                  <div className="flex items-center justify-between">
                                    <span className="font-bold text-slate-900">{r.user?.name || "Student"}</span>
                                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                                      <Star className="w-3 h-3 fill-amber-400" /> {r.rating} / 5
                                    </div>
                                  </div>
                                  {r.comment && <p className="text-slate-600 text-xs leading-normal">&ldquo;{r.comment}&rdquo;</p>}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right 1 Col: Metadata Sidebar */}
                      <div className="space-y-4">
                        {/* Stats Box */}
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
                          <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] pb-2 border-b border-slate-200">
                            Inspection Summary
                          </h4>

                          <div className="space-y-2 text-slate-700 font-medium">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Total Enrolled Students</span>
                              <span className="font-bold text-slate-900">{fullCourseDetails.totalStudents || 0}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Average Rating</span>
                              <span className="font-bold text-slate-900 flex items-center gap-1">
                                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                {fullCourseDetails.averageRating ? fullCourseDetails.averageRating.toFixed(1) : "0.0"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Total Lessons</span>
                              <span className="font-bold text-slate-900">{fullCourseDetails.lessons?.length || 0}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Duration</span>
                              <span className="font-bold text-slate-900">{fullCourseDetails.duration || "N/A"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Created Date</span>
                              <span className="font-bold text-slate-900">{new Date(fullCourseDetails.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>

                        {/* Creator Card */}
                        <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 space-y-2 text-xs">
                          <span className="text-[10px] font-extrabold text-purple-700 uppercase tracking-wider block">Creator Info</span>
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-purple-200 text-purple-800 font-extrabold flex items-center justify-center shrink-0">
                              {fullCourseDetails.creator?.name ? fullCourseDetails.creator.name.charAt(0).toUpperCase() : "C"}
                            </div>
                            <div>
                              <span className="font-bold text-slate-900 block">{fullCourseDetails.creator?.name}</span>
                              <span className="text-[10px] text-slate-500 block">{fullCourseDetails.creator?.email}</span>
                            </div>
                          </div>
                          {fullCourseDetails.creator?.bio && (
                            <p className="text-[11px] text-slate-600 line-clamp-3 pt-1">{fullCourseDetails.creator.bio}</p>
                          )}
                        </div>

                        <Button
                          type="button"
                          onClick={() => setActiveTab("LESSON_PLAYER")}
                          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
                        >
                          <PlayCircle className="w-4 h-4 mr-1.5" /> Inspect Video Lessons
                        </Button>
                      </div>
                    </div>
                  ) : (
                    /* -- READ-ONLY VIDEO & LESSON INSPECTOR TAB -- */
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Left 2 Cols: Video Player & Lesson Details */}
                      <div className="lg:col-span-2 space-y-4">
                        {activeLesson ? (
                          <>
                            {/* Video Container */}
                            <div className="space-y-2">
                              {renderVideoPlayer(activeLesson.videoUrl)}
                              <div className="flex items-center justify-between text-xs pt-1">
                                <span className="font-bold text-slate-900 text-sm">
                                  Lesson {activeLesson.order}: {activeLesson.title}
                                </span>
                                {activeLesson.duration && (
                                  <span className="text-slate-500 font-medium flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {activeLesson.duration} mins
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Lesson Description */}
                            {activeLesson.description && (
                              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1 text-xs">
                                <span className="font-bold text-slate-900 block">Lesson Notes / Overview:</span>
                                <p className="text-slate-600 leading-relaxed">{activeLesson.description}</p>
                              </div>
                            )}

                            {/* Notes / Attachment Inspection */}
                            {activeLesson.pdfUrl && (
                              <div className="p-3.5 bg-blue-50/70 rounded-2xl border border-blue-100 flex items-center justify-between text-xs text-blue-900">
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                                  <div>
                                    <span className="font-bold block">Lesson Notes / PDF Attachment</span>
                                    <span className="text-[10px] text-blue-600">Available for student download</span>
                                  </div>
                                </div>

                                <a
                                  href={activeLesson.pdfUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs transition-colors shadow-2xs"
                                >
                                  <Download className="w-3.5 h-3.5" /> View Notes PDF
                                </a>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="py-24 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                            No lessons uploaded for this course yet.
                          </div>
                        )}
                      </div>

                      {/* Right 1 Col: Interactive Lessons Selector List */}
                      <div className="space-y-3">
                        <h4 className="font-bold text-slate-900 text-xs flex items-center justify-between">
                          <span>Course Syllabus ({fullCourseDetails.lessons?.length || 0} Lessons)</span>
                          <span className="text-[10px] font-semibold text-slate-400">Click to preview</span>
                        </h4>

                        <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
                          {fullCourseDetails.lessons?.map((l: LessonRecord) => {
                            const isSelected = activeLesson?.id === l.id;
                            return (
                              <button
                                key={l.id}
                                type="button"
                                onClick={() => setActiveLesson(l)}
                                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 ${
                                  isSelected
                                    ? "bg-indigo-50 border-indigo-300 text-indigo-950 font-bold shadow-2xs"
                                    : "bg-slate-50/70 border-slate-100 hover:bg-slate-100 text-slate-700"
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <PlayCircle className={`w-4 h-4 shrink-0 ${isSelected ? "text-indigo-600" : "text-slate-400"}`} />
                                  <span className="truncate">
                                    {l.order}. {l.title}
                                  </span>
                                </div>

                                {l.pdfUrl && (
                                  <span title="Has PDF Attachment">
                                    <FileText className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Modal Footer Controls */}
                <div className="bg-slate-50 p-4 px-6 border-t border-slate-200 flex items-center justify-between shrink-0 text-xs">
                  <Link
                    href={`/courses/${fullCourseDetails.id}`}
                    target="_blank"
                    className="font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                  >
                    <Globe className="w-3.5 h-3.5" /> Public View ↗
                  </Link>

                  <div className="flex items-center gap-2.5">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setViewingCourseId(null);
                        setFullCourseDetails(null);
                      }}
                    >
                      Close Inspection
                    </Button>

                    <Button
                      type="button"
                      disabled={actionId === fullCourseDetails.id}
                      onClick={() => handleTogglePublish(fullCourseDetails.id, fullCourseDetails.isPublished)}
                      className={fullCourseDetails.isPublished ? "bg-slate-800 text-white" : "bg-emerald-600 text-white"}
                    >
                      {actionId === fullCourseDetails.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : fullCourseDetails.isPublished ? (
                        "Unpublish Course"
                      ) : (
                        "Approve & Publish Course"
                      )}
                    </Button>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* -- Delete Confirmation Modal -- */}
      {deletingCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 max-w-sm w-full space-y-4 shadow-xl">
            <div className="flex items-center gap-3 text-red-600">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h4 className="text-base font-bold text-slate-900">Delete Course</h4>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to delete <span className="font-bold text-slate-900">&ldquo;{deletingCourse.title}&rdquo;</span>? This operation will remove the course permanently.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button type="button" variant="secondary" onClick={() => setDeletingCourse(null)}>
                Cancel
              </Button>
              <Button
                type="button"
                variant="danger"
                disabled={actionId === deletingCourse.id}
                onClick={handleDeleteCourse}
              >
                {actionId === deletingCourse.id ? <Loader2 className="w-4 h-4 animate-spin" /> : "Confirm Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
