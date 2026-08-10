"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lock,
  Loader2,
  BookOpen,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { learningClientService, CourseLearningDetailsResponse, AuthorizedLessonResponse } from "@/services/learning";
import { VideoPlayer } from "@/components/learning/VideoPlayer";
import { PdfViewer } from "@/components/learning/PdfViewer";
import { LessonSidebar } from "@/components/learning/LessonSidebar";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

import { LessonCompletionToggle } from "@/components/progress/LessonCompletionToggle";
import { CompletedBadge } from "@/components/progress/CompletedBadge";
import { CourseProgressSummary } from "@/components/progress/CourseProgressSummary";
import { ReviewList } from "@/components/review/ReviewList";
import { CourseCommunity } from "@/components/community/CourseCommunity";

import { usePageTitle } from "@/context/PageTitleContext";

export default function CourseLearningWorkspacePage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const courseId = (params.id as string) || "";
  const requestedLessonId = searchParams.get("lessonId");

  const [courseData, setCourseData] = useState<CourseLearningDetailsResponse | null>(null);
  const [currentLessonData, setCurrentLessonData] = useState<AuthorizedLessonResponse | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [isLessonLoading, setIsLessonLoading] = useState(false);

  usePageTitle(courseData?.course?.title || null);

  // 1. Fetch Course Learning Details & Lessons
  const fetchCourseData = useCallback(async () => {
    if (!courseId) return;
    try {
      const res = await learningClientService.getCourseLearningDetails(courseId);
      if (res.data) {
        const data = res.data;
        setCourseData(data);

        const allLessons = data.lessons || [];
        const completedSet = new Set(data.completedLessonIds || []);

        // Validate requestedLessonId against published course lessons
        const isValidRequested = requestedLessonId
          ? allLessons.some((l) => l.id === requestedLessonId)
          : false;

        let initialId = isValidRequested ? requestedLessonId : null;

        // If no valid requested lesson, check lastLessonId
        if (!initialId && data.lastLessonId) {
          const lastId = data.lastLessonId;
          const isValidLast = allLessons.some((l) => l.id === lastId);
          if (isValidLast) {
            initialId = lastId;
          }
        }

        // If still no initialId, find first uncompleted lesson
        if (!initialId && allLessons.length > 0) {
          const uncompleted = allLessons.find((l) => !completedSet.has(l.id));
          if (uncompleted) {
            initialId = uncompleted.id;
          } else {
            // All lessons completed -> open last lesson (or first lesson)
            initialId = allLessons[allLessons.length - 1]?.id || allLessons[0].id;
          }
        }

        if (initialId) {
          setActiveLessonId(initialId);
          if (requestedLessonId && requestedLessonId !== initialId) {
            router.replace(`/dashboard/courses/${courseId}/learn?lessonId=${initialId}`, { scroll: false });
          }
        }
      }
    } catch {
      toast.error("Failed to load course content");
      router.push("/dashboard/courses");
    } finally {
      setIsLoading(false);
    }
  }, [courseId, requestedLessonId, router]);

  useEffect(() => {
    fetchCourseData();
  }, [fetchCourseData]);

  // 2. Fetch Authorized Single Lesson Data
  const fetchLessonData = useCallback(
    async (targetId: string) => {
      if (!targetId) return;
      setIsLessonLoading(true);
      try {
        const res = await learningClientService.getLesson(targetId);
        if (res.data) {
          setCurrentLessonData(res.data);
        }
      } catch {
        // Fallback safely to first lesson of the course if requested lesson fails or is invalid
        if (courseData?.lessons && courseData.lessons.length > 0) {
          const fallbackId = courseData.lessons[0].id;
          if (fallbackId !== targetId) {
            setActiveLessonId(fallbackId);
            router.replace(`/dashboard/courses/${courseId}/learn?lessonId=${fallbackId}`, { scroll: false });
            return;
          }
        }
        toast.error("Lesson error", {
          description: "You must be enrolled to view this paid lesson.",
        });
      } finally {
        setIsLessonLoading(false);
      }
    },
    [courseData, courseId, router]
  );

  useEffect(() => {
    if (activeLessonId) {
      fetchLessonData(activeLessonId);
    }
  }, [activeLessonId, fetchLessonData]);

  // Handle Video Auto-Completion on finish
  const handleVideoEnded = async () => {
    if (!currentLessonData || !courseData?.isEnrolled || currentLessonData.isCompleted) return;
    try {
      const res = await learningClientService.toggleProgress(currentLessonData.lesson.id);
      if (res.success && res.data?.isCompleted) {
        toast.success("Lesson Completed! (Saved Automatically)");
        setCurrentLessonData((prev) => (prev ? { ...prev, isCompleted: true } : null));
        await fetchCourseData();
      }
    } catch {
      // Ignore background auto-save errors gracefully
    }
  };

  // Callback when user toggles lesson progress manually
  const handleToggleComplete = async (newCompletedStatus: boolean) => {
    setCurrentLessonData((prev) => (prev ? { ...prev, isCompleted: newCompletedStatus } : null));
    await fetchCourseData();
  };

  if (isLoading || !courseData || !courseData.course) {
    return (
      <div className="py-24 text-center text-slate-400 flex flex-col items-center">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
        <p className="text-xs font-semibold text-slate-600">Loading learning workspace...</p>
      </div>
    );
  }

  const { course, lessons, isEnrolled, completedLessonIds, progressPercentage } = courseData;
  const currentLesson = currentLessonData?.lesson;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Workspace Top Header Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <Link
            href="/dashboard/my-learning"
            className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors shrink-0"
            title="Back to My Learning"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {course.category?.name && (
                <span className="px-2 py-0.5 text-[10px] font-extrabold bg-blue-50 text-blue-700 rounded-md uppercase">
                  {course.category.name}
                </span>
              )}
              {!isEnrolled && (
                <span className="px-2 py-0.5 text-[10px] font-extrabold bg-amber-50 text-amber-700 rounded-md">
                  Preview Mode
                </span>
              )}
              {progressPercentage === 100 && <CompletedBadge size="sm" />}
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
              {course.title}
            </h1>
          </div>
        </div>

        {/* Enrollment Status / Progress */}
        {isEnrolled ? (
          <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 shrink-0">
            <div className="text-right">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Overall Progress
              </p>
              <p className="text-xs font-bold text-blue-600">{progressPercentage}% Completed</p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-blue-600 flex items-center justify-center font-bold text-[11px] text-blue-700 bg-white">
              {progressPercentage}%
            </div>
          </div>
        ) : (
          <Link
            href={`/dashboard/courses/${course.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Enroll to Access All Lessons</span>
          </Link>
        )}
      </div>

      {/* Main Learning Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left / Main Workspace (Video + Notes + Description) */}
        <div className="lg:col-span-2 space-y-6">
          {isLessonLoading ? (
            <div className="aspect-video w-full bg-slate-900 rounded-2xl flex items-center justify-center text-white">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            </div>
          ) : currentLesson ? (
            <div className="space-y-6">
              {/* Video Player */}
              <VideoPlayer
                videoUrl={currentLesson.videoUrl}
                title={currentLesson.title}
                onEnded={handleVideoEnded}
              />

              {/* Lesson Info Header */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-blue-600">
                        Lesson {currentLesson.order}
                      </span>
                      {currentLesson.isPreview && (
                        <span className="px-2 py-0.5 text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md">
                          Free Preview
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mt-1">
                      {currentLesson.title}
                    </h2>
                  </div>

                  {/* Mark Complete Toggle */}
                  {isEnrolled && (
                    <LessonCompletionToggle
                      lessonId={currentLesson.id}
                      isCompleted={currentLessonData?.isCompleted ?? false}
                      isEnrolled={isEnrolled}
                      onToggle={handleToggleComplete}
                    />
                  )}
                </div>

                {/* Lesson Description */}
                {currentLesson.description && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      About this lesson
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {currentLesson.description}
                    </p>
                  </div>
                )}

                {/* PDF Viewer / Download Component below lesson description */}
                <PdfViewer
                  pdfUrl={currentLesson.pdfUrl}
                  lessonTitle={currentLesson.title}
                />
              </div>

              {/* Previous / Next Lesson Navigation Footer */}
              <div className="flex items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
                {currentLessonData?.prevLessonId ? (
                  <button
                    onClick={() => setActiveLessonId(currentLessonData.prevLessonId!)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Lesson</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentLessonData?.nextLessonId ? (
                  <button
                    onClick={() => setActiveLessonId(currentLessonData.nextLessonId!)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-xs ml-auto"
                  >
                    <span>Next Lesson</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div />
                )}
              </div>
              {/* Course Reviews Section */}
              <ReviewList courseId={course.id} isEnrolled={isEnrolled} />
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <Lock className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">Access Restricted</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                You must be enrolled in this course to view this paid lesson.
              </p>
              <Link
                href={`/dashboard/courses/${course.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
              >
                Enroll Now
              </Link>
            </div>
          )}
        </div>

        {/* Right Sidebar (Lesson List & Accordion) */}
        <div className="lg:col-span-1 sticky top-24">
          <LessonSidebar
            courseId={course.id}
            lessons={lessons}
            currentLessonId={activeLessonId}
            completedLessonIds={completedLessonIds}
            isEnrolled={isEnrolled}
            progressPercentage={progressPercentage}
            onSelectLesson={(id) => setActiveLessonId(id)}
          />
        </div>
      </div>
    </div>
  );
}
