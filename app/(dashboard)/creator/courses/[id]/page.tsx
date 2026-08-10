"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Edit2,
  Globe,
  GlobeLock,
  Copy,
  Trash2,
  BookOpen,
  Clock,
  Star,
  Tag,
  BarChart,
  DollarSign,
  Users,
  CheckCircle2,
  Video,
  Plus,
  FileText,
  Sparkles,
  Loader2,
  Eye,
  Play,
} from "lucide-react";
import { Course } from "@/types/course";
import { Lesson } from "@/types/lesson";
import { formatPrice } from "@/utils/currency";
import { courseClientService } from "@/services/course";
import { lessonClientService } from "@/services/lesson";
import { CourseConfirmModal } from "@/components/course/CourseConfirmModal";
import { ReviewList } from "@/components/review/ReviewList";
import { CreatorLessonPreviewModal } from "@/components/creator/CreatorLessonPreviewModal";
import { CourseCommunity } from "@/components/community/CourseCommunity";
import { MessageSquare } from "lucide-react";

export default function CourseDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLessonsLoading, setIsLessonsLoading] = useState(true);

  // Preview Modal
  const [previewLessonId, setPreviewLessonId] = useState<string | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Modals
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [isDuplicating, setIsDuplicating] = useState(false);
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);

  const fetchCourse = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const res = await courseClientService.getCourseById(id, true);
      const fetchedCourse = (res.data as any)?.course || res.data;
      if (fetchedCourse) setCourse(fetchedCourse);
    } catch {
      toast.error("Course not found or access denied");
      router.push("/creator/courses");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchLessons = async () => {
    if (!id) return;
    setIsLessonsLoading(true);
    try {
      const res = await lessonClientService.getCourseLessons(id, { limit: 100 });
      if (res.data?.lessons) {
        const sorted = [...res.data.lessons].sort((a, b) => a.order - b.order);
        setLessons(sorted);
      }
    } catch {
      // ignore
    } finally {
      setIsLessonsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
    fetchLessons();
  }, [id]);

  const handleTogglePublish = async () => {
    if (!course) return;
    try {
      const res = await courseClientService.togglePublishCourse(course.id);
      const updatedCourse = (res.data as any)?.course || res.data;
      if (updatedCourse && (updatedCourse.id || updatedCourse.title)) {
        setCourse(updatedCourse);
        const action = updatedCourse.isPublished ? "published" : "unpublished";
        toast.success(`Course ${action}`);
      } else {
        toast.error("Failed to update publish status");
      }
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "response" in err && (err as any).response?.data?.message
          ? (err as any).response.data.message
          : "Failed to update publish status";
      toast.error(message);
    }
  };

  const handleConfirmDuplicate = async () => {
    if (!course) return;
    setIsDuplicating(true);
    try {
      const res = await courseClientService.duplicateCourse(course.id);
      const duplicatedCourse = (res.data as any)?.course || res.data;
      if (duplicatedCourse && (duplicatedCourse.id || duplicatedCourse.title)) {
        toast.success("Course duplicated");
        router.push(`/creator/courses/${duplicatedCourse.id}`);
      } else {
        toast.error("Failed to duplicate course");
      }
    } catch {
      toast.error("Failed to duplicate course");
    } finally {
      setIsDuplicating(false);
      setShowDuplicateModal(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!course) return;
    setIsDeleting(true);
    try {
      await courseClientService.deleteCourse(course.id);
      toast.success("Course deleted");
      router.push("/creator/courses");
    } catch {
      toast.error("Failed to delete course");
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const [activeTab, setActiveTab] = useState<"overview" | "community" | "reviews">("overview");

  if (isLoading || !course) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
        <p className="text-sm text-slate-500">Loading course details…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => router.push("/creator/courses")}
            className="h-10 w-10 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center transition-colors"
            title="Back to Courses"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                {course.title}
              </h1>
              {course.isPublished ? (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center gap-1">
                  <Globe className="w-3 h-3" /> Published
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100 flex items-center gap-1">
                  <GlobeLock className="w-3 h-3" /> Draft
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Slug: <code className="bg-slate-100 px-1.5 py-0.5 rounded">{course.slug}</code>
            </p>
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {lessons.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setPreviewLessonId(lessons[0].id);
                setShowPreviewModal(true);
              }}
              className="h-9 px-3.5 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition-colors flex items-center gap-1.5 shadow-xs"
              title="Watch and preview your course lessons as creator"
            >
              <Eye className="w-3.5 h-3.5" /> Preview Course Mode
            </button>
          )}

          <Link
            href={`/creator/courses/${course.id}/lessons`}
            className="h-9 px-3.5 text-xs font-semibold rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Video className="w-3.5 h-3.5" /> Manage Lessons ({course.totalLessons})
          </Link>

          <Link
            href={`/creator/courses/${course.id}/edit`}
            className="h-9 px-3.5 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Edit2 className="w-3.5 h-3.5" /> Edit Course
          </Link>

          <button
            type="button"
            onClick={handleTogglePublish}
            className={`h-9 px-3.5 text-xs font-semibold rounded-xl border transition-colors flex items-center gap-1.5 ${
              course.isPublished
                ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
            }`}
          >
            {course.isPublished ? (
              <>
                <GlobeLock className="w-3.5 h-3.5" /> Unpublish
              </>
            ) : (
              <>
                <Globe className="w-3.5 h-3.5" /> Publish Now
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowDuplicateModal(true)}
            className="h-9 px-3 text-xs font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
          >
            <Copy className="w-3.5 h-3.5" /> Duplicate
          </button>

          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="h-9 px-3 text-xs font-semibold rounded-xl border border-red-200 text-red-600 hover:bg-red-50 transition-colors flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "overview"
              ? "bg-blue-600 text-white shadow-2xs"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" /> Overview
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("community")}
          className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "community"
              ? "bg-purple-600 text-white shadow-2xs"
              : "bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" /> Updates ⭐
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "reviews"
              ? "bg-indigo-600 text-white shadow-2xs"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Star className="w-3.5 h-3.5" /> Reviews & Ratings
        </button>
      </div>

      {activeTab === "community" ? (
        <CourseCommunity courseId={course.id} isCreator={true} />
      ) : activeTab === "reviews" ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <ReviewList courseId={course.id} isEnrolled={true} />
        </div>
      ) : (
        /* Main Grid: Details & Overview */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Main Media & Description */}
        <div className="lg:col-span-2 space-y-6">
          {/* Thumbnail Media Box */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="relative h-64 sm:h-80 w-full bg-slate-100">
              {course.thumbnailUrl ? (
                <Image
                  src={course.thumbnailUrl}
                  alt={course.title}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold text-3xl p-8 text-center">
                  {course.title}
                </div>
              )}
            </div>

            {/* Overview Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-100 p-4 bg-slate-50/50 text-center">
              <div className="p-3">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Price</p>
                <p className="text-base font-bold text-slate-900 mt-0.5">
                  {formatPrice(course.discountPrice !== null && course.discountPrice !== undefined ? course.discountPrice : course.price)}
                </p>
              </div>
              <div className="p-3">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Students</p>
                <p className="text-base font-bold text-slate-900 mt-0.5 flex items-center justify-center gap-1">
                  <Users className="w-4 h-4 text-blue-500" /> {course.totalStudents}
                </p>
              </div>
              <div className="p-3">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Rating</p>
                <p className="text-base font-bold text-slate-900 mt-0.5 flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {course.averageRating.toFixed(1)}
                </p>
              </div>
              <div className="p-3">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Lessons</p>
                <p className="text-base font-bold text-slate-900 mt-0.5 flex items-center justify-center gap-1">
                  <BookOpen className="w-4 h-4 text-indigo-500" /> {course.totalLessons}
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Description Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-3">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Course Description
            </h2>
            <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {course.description}
            </div>
          </div>

          {/* ── Course Lessons List Section ───────────────────────────────────── */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center font-bold">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Course Lessons ({lessons.length})
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    All video lectures and study resources for this course
                  </p>
                </div>
              </div>

              <Link
                href={`/creator/courses/${course.id}/lessons/new`}
                className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-colors inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Lesson</span>
              </Link>
            </div>

            {isLessonsLoading ? (
              <div className="py-8 text-center text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin text-purple-600 mx-auto mb-2" />
                <p className="text-xs font-semibold">Loading course lessons...</p>
              </div>
            ) : lessons.length === 0 ? (
              <div className="py-8 text-center bg-slate-50/60 rounded-xl border border-dashed border-slate-200 p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center mx-auto">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-800">No lessons added yet</h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Start building your course content by creating video lessons and adding downloadable notes.
                  </p>
                </div>
                <Link
                  href={`/creator/courses/${course.id}/lessons/new`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Lesson
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {lessons.map((lesson, idx) => (
                  <div
                    key={lesson.id}
                    onClick={() => {
                      setPreviewLessonId(lesson.id);
                      setShowPreviewModal(true);
                    }}
                    className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/40 hover:bg-white hover:border-purple-300 hover:shadow-sm cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                  >
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                      <div className="h-8 w-8 rounded-xl bg-purple-100 text-purple-800 font-extrabold text-xs flex items-center justify-center shrink-0 border border-purple-200/60 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 truncate group-hover:text-purple-600 transition-colors">
                            #{idx + 1}. {lesson.title}
                          </h4>

                          {/* Published / Draft Status Badge */}
                          {lesson.isPublished ? (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center gap-1">
                              <Globe className="w-3 h-3" /> Published
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-100 flex items-center gap-1">
                              <GlobeLock className="w-3 h-3" /> Draft
                            </span>
                          )}

                          {/* Free Preview Badge */}
                          {lesson.isPreview && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100 flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> Preview
                            </span>
                          )}
                        </div>

                        {/* Short Description */}
                        {lesson.description && (
                          <p className="text-xs text-slate-500 line-clamp-1">
                            {lesson.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Indicators Bar */}
                    <div className="flex items-center gap-2.5 shrink-0 text-xs font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500 text-white rounded-lg text-[11px] font-bold shadow-2xs group-hover:bg-amber-600 transition-colors">
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch Preview</span>
                      </span>

                      {/* Video Indicator */}
                      {lesson.videoUrl && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg border border-slate-200/70 text-[11px]">
                          <Video className="w-3.5 h-3.5 text-blue-600" />
                          <span>Video</span>
                          {lesson.duration ? (
                            <span className="text-slate-400 font-normal">({lesson.duration}m)</span>
                          ) : null}
                        </span>
                      )}

                      {/* PDF Notes Indicator */}
                      {lesson.pdfUrl && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-purple-50 text-purple-700 rounded-lg border border-purple-100 text-[11px]">
                          <FileText className="w-3.5 h-3.5 text-purple-600" />
                          <span>PDF Notes</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Creator Student Reviews Section */}
          <ReviewList courseId={course.id} />
        </div>

        {/* Right 1 Col: Metadata Cards */}
        <div className="space-y-6">
          {/* Metadata Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Course Metadata
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-slate-400" /> Category
                </span>
                <span className="font-semibold text-slate-900">
                  {course.category?.name || "Uncategorized"}
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <BarChart className="w-3.5 h-3.5 text-slate-400" /> Difficulty Level
                </span>
                <span className="font-semibold text-slate-900 capitalize">
                  {course.level.toLowerCase()}
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-slate-400" /> Language
                </span>
                <span className="font-semibold text-slate-900">
                  {course.language}
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" /> Total Duration
                </span>
                <span className="font-semibold text-slate-900">
                  {course.duration}
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" /> Free Preview
                </span>
                <span className={`font-semibold ${course.isFreePreview ? "text-emerald-600" : "text-slate-400"}`}>
                  {course.isFreePreview ? "Enabled" : "Disabled"}
                </span>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-slate-400" /> Pricing
                </span>
                <div className="text-right">
                  <span className="font-bold text-slate-900">
                    {formatPrice(course.discountPrice !== null && course.discountPrice !== undefined ? course.discountPrice : course.price)}
                  </span>
                  {course.discountPrice !== null && course.discountPrice !== undefined && (
                    <span className="text-slate-400 line-through ml-1.5">
                      {formatPrice(course.price)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Delete Confirmation Modal */}
      <CourseConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
        variant="danger"
        title="Delete Course?"
        description={`Are you sure you want to delete "${course.title}"? All course data will be permanently removed.`}
        confirmLabel="Delete Course"
      />

      {/* Duplicate Confirmation Modal */}
      <CourseConfirmModal
        isOpen={showDuplicateModal}
        onClose={() => setShowDuplicateModal(false)}
        onConfirm={handleConfirmDuplicate}
        isLoading={isDuplicating}
        variant="duplicate"
        title="Duplicate Course?"
        description={`Do you want to create a copy of "${course.title}"?`}
        confirmLabel="Duplicate Course"
      />

      {/* Creator Lesson Preview Player Modal */}
      <CreatorLessonPreviewModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        lessons={lessons}
        activeLessonId={previewLessonId}
        onSelectLesson={(lessonId) => setPreviewLessonId(lessonId)}
        courseTitle={course.title}
        courseId={course.id}
      />
    </div>
  );
}
