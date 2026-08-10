"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Plus,
  Video,
  Clock,
  BookOpen,
  Eye,
} from "lucide-react";
import { Course } from "@/types/course";
import { Lesson, LessonFilterParams } from "@/types/lesson";
import { courseClientService } from "@/services/course";
import { lessonClientService } from "@/services/lesson";
import { LessonTable } from "@/components/lesson/LessonTable";
import { LessonConfirmModal } from "@/components/lesson/LessonConfirmModal";
import { CreatorLessonPreviewModal } from "@/components/creator/CreatorLessonPreviewModal";
import { Button } from "@/components/ui/Button";

export default function CourseLessonsManagementPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params?.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState<{ all: number; published: number; draft: number }>({
    all: 0,
    published: 0,
    draft: 0,
  });
  const [totalPages, setTotalPages] = useState(1);

  const [isLoadingCourse, setIsLoadingCourse] = useState(true);
  const [isLoadingLessons, setIsLoadingLessons] = useState(true);
  const [isReordering, setIsReordering] = useState(false);

  const [filterParams, setFilterParams] = useState<LessonFilterParams>({
    search: "",
    status: "all",
    page: 1,
    limit: 50,
  });

  // Preview Modal state
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const [lessonToDelete, setLessonToDelete] = useState<Lesson | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [lessonToToggle, setLessonToToggle] = useState<Lesson | null>(null);
  const [isTogglingPublish, setIsTogglingPublish] = useState(false);

  // Fetch course metadata
  const fetchCourse = useCallback(async () => {
    if (!courseId) return;
    setIsLoadingCourse(true);
    try {
      const res = await courseClientService.getCourseById(courseId);
      if (res.data?.course) {
        setCourse(res.data.course);
      }
    } catch {
      toast.error("Course not found or access denied");
      router.push("/creator/courses");
    } finally {
      setIsLoadingCourse(false);
    }
  }, [courseId, router]);

  // Fetch lessons list
  const fetchLessons = useCallback(async () => {
    if (!courseId) return;
    setIsLoadingLessons(true);
    try {
      const res = await lessonClientService.getCourseLessons(courseId, filterParams);
      if (res.data) {
        setLessons(res.data.lessons);
        setTotal(res.data.total);
        setTotalPages(res.data.totalPages);
        if (res.data.counts) {
          setCounts(res.data.counts);
        }
      }
    } catch {
      toast.error("Failed to load lessons");
    } finally {
      setIsLoadingLessons(false);
    }
  }, [courseId, filterParams]);

  useEffect(() => {
    fetchCourse();
  }, [fetchCourse]);

  useEffect(() => {
    fetchLessons();
  }, [fetchLessons]);

  const handleFilterChange = (newParams: Partial<LessonFilterParams>) => {
    setFilterParams((prev) => ({ ...prev, ...newParams }));
  };

  const handleViewLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setShowPreviewModal(true);
  };

  const handlePromptDelete = (lesson: Lesson) => {
    setLessonToDelete(lesson);
  };

  const handleConfirmDelete = async () => {
    if (!lessonToDelete) return;
    setIsDeleting(true);
    try {
      await lessonClientService.deleteLesson(lessonToDelete.id);
      toast.success(`Lesson "${lessonToDelete.title}" deleted`);
      setLessonToDelete(null);
      fetchLessons();
      fetchCourse();
    } catch {
      toast.error("Failed to delete lesson");
    } finally {
      setIsDeleting(false);
    }
  };

  const handlePromptTogglePublish = (lesson: Lesson) => {
    setLessonToToggle(lesson);
  };

  const handleConfirmTogglePublish = async () => {
    if (!lessonToToggle) return;
    setIsTogglingPublish(true);
    const targetStatus = !lessonToToggle.isPublished;
    try {
      const res = await lessonClientService.togglePublishLesson(lessonToToggle.id, targetStatus);
      const updatedLesson = (res.data as any)?.lesson || res.data;
      if (updatedLesson && (updatedLesson.id || updatedLesson.title)) {
        const action = updatedLesson.isPublished ? "published" : "unpublished";
        toast.success(`Lesson ${action}`);
        setLessonToToggle(null);
        fetchLessons();
      } else {
        toast.error("Failed to update published status");
      }
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "response" in err && (err as any).response?.data?.message
          ? (err as any).response.data.message
          : "Failed to update published status";
      toast.error(msg);
    } finally {
      setIsTogglingPublish(false);
    }
  };

  // Move order up / down and sync with backend
  const handleMoveOrder = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= lessons.length) return;

    const updated = [...lessons];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    const reorderedItems = updated.map((item, idx) => ({
      id: item.id,
      order: idx + 1,
    }));

    setLessons(
      updated.map((item, idx) => ({
        ...item,
        order: idx + 1,
      }))
    );

    setIsReordering(true);
    try {
      const res = await lessonClientService.reorderLessons(courseId, reorderedItems);
      if (res.data?.lessons) {
        setLessons(res.data.lessons);
        toast.success("Lessons reordered");
      }
    } catch {
      toast.error("Failed to save reordered lessons");
      fetchLessons();
    } finally {
      setIsReordering(false);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <button
            onClick={() => router.push(`/creator/courses/${courseId}`)}
            className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors mb-1"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Back to Course Details
          </button>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-slate-900">Lessons</h1>
            {course && (
              <span className="px-3 py-1 text-sm font-bold bg-blue-100 text-blue-700 rounded-full border border-blue-200">
                {counts.all} Lessons
              </span>
            )}
          </div>
          {course && (
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 font-medium pt-1">
              <span>Course: <strong className="text-slate-900">{course.title}</strong></span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-slate-400" /> Total Duration: <strong className="text-slate-900">{course.duration || "0 mins"}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Action Header Buttons */}
        <div className="flex items-center gap-2.5">
          {lessons.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectedLesson(lessons[0]);
                setShowPreviewModal(true);
              }}
              className="h-11 px-5 inline-flex items-center justify-center text-sm font-extrabold rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 border border-amber-600/80 shadow-xs transition-all active:scale-[0.98]"
            >
              <Eye className="w-4 h-4 mr-2 text-slate-950" /> Preview Course
            </button>
          )}

          <Link href={`/creator/courses/${courseId}/lessons/new`}>
            <Button size="md">
              <Plus className="w-5 h-5 mr-2" /> Add Lesson
            </Button>
          </Link>
        </div>
      </div>

      {/* Lesson Table Component */}
      <LessonTable
        lessons={lessons}
        courseId={courseId}
        isLoading={isLoadingLessons}
        total={total}
        counts={counts}
        page={filterParams.page || 1}
        limit={filterParams.limit || 50}
        totalPages={totalPages}
        filterParams={filterParams}
        onFilterChange={handleFilterChange}
        onViewLesson={handleViewLesson}
        onTogglePublish={handlePromptTogglePublish}
        onDeleteLesson={handlePromptDelete}
        onMoveOrder={handleMoveOrder}
        isReordering={isReordering}
      />

      {/* Creator Lesson Preview Player Modal */}
      <CreatorLessonPreviewModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        lessons={lessons}
        activeLessonId={selectedLesson?.id || null}
        onSelectLesson={(lessonId) => {
          const target = lessons.find((l) => l.id === lessonId);
          if (target) setSelectedLesson(target);
        }}
        courseTitle={course?.title}
        courseId={courseId}
      />

      {/* Delete Confirmation Modal */}
      <LessonConfirmModal
        isOpen={!!lessonToDelete}
        onClose={() => setLessonToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Lesson"
        description={`Are you sure you want to delete "${lessonToDelete?.title}"? This action cannot be undone and will remove all video attachments and student progress for this lesson.`}
        confirmText="Delete Lesson"
        confirmVariant="danger"
        isLoading={isDeleting}
      />

      {/* Publish Toggle Confirmation Modal */}
      <LessonConfirmModal
        isOpen={!!lessonToToggle}
        onClose={() => setLessonToToggle(null)}
        onConfirm={handleConfirmTogglePublish}
        title={lessonToToggle?.isPublished ? "Unpublish Lesson" : "Publish Lesson"}
        description={`Are you sure you want to ${
          lessonToToggle?.isPublished ? "unpublish" : "publish"
        } "${lessonToToggle?.title}"? ${
          lessonToToggle?.isPublished
            ? "Students will no longer see this lesson in the course player."
            : "Enrolled students will immediately gain access to this lesson."
        }`}
        confirmText={lessonToToggle?.isPublished ? "Unpublish" : "Publish"}
        confirmVariant={lessonToToggle?.isPublished ? "warning" : "primary"}
        isLoading={isTogglingPublish}
      />
    </div>
  );
}
