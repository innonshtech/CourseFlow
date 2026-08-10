"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  PlayCircle,
  Search,
  Compass,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { progressClientService } from "@/services/progress";
import { EnrolledCourseProgressItem } from "@/types/progress";
import { ContinueLearningCard } from "@/components/progress/ContinueLearningCard";
import { CompletedBadge } from "@/components/progress/CompletedBadge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Role } from "@/types/auth";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

export default function StudentMyLearningPage() {
  return (
    <ProtectedRoute allowedRoles={[Role.STUDENT]}>
      <MyLearningContent />
    </ProtectedRoute>
  );
}

function MyLearningContent() {
  const [courses, setCourses] = useState<EnrolledCourseProgressItem[]>([]);
  const [continueLearningItem, setContinueLearningItem] = useState<EnrolledCourseProgressItem | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "inProgress" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    progressClientService
      .getOverallProgress()
      .then((res) => {
        if (res.data) {
          const allCourses = [...res.data.inProgressCourses, ...res.data.completedCourses];
          setCourses(allCourses);
          setContinueLearningItem(res.data.continueLearning);
        }
      })
      .catch(() => {})
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const tabFilteredCourses = courses.filter((item) => {
    if (activeTab === "completed") return item.isCompleted;
    if (activeTab === "inProgress") return !item.isCompleted;
    return true;
  });

  const finalFilteredCourses = tabFilteredCourses.filter(
    (item) =>
      item.course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.course.category?.name &&
        item.course.category.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.course.creator?.name &&
        item.course.creator.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const completedCount = courses.filter((c) => c.isCompleted).length;
  const inProgressCount = courses.filter((c) => !c.isCompleted).length;

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                My Learning
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-100 text-blue-700">
                {courses.length} {courses.length === 1 ? "course" : "courses"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Access your enrolled courses, watch video lessons, and track your progress.
            </p>
          </div>
        </div>

        {/* Search Bar */}
        {courses.length > 0 && (
          <div className="w-full sm:w-64">
            <Input
              type="text"
              placeholder="Search enrolled courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-slate-400" />}
              className="h-10 text-xs"
            />
          </div>
        )}
      </div>

      {/* Continue Learning Banner */}
      {!isLoading && continueLearningItem && (
        <ContinueLearningCard item={continueLearningItem} />
      )}

      {/* Filter Tabs */}
      {!isLoading && courses.length > 0 && (
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === "all"
                ? "bg-blue-600 text-white shadow-xs"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
            }`}
          >
            All Courses ({courses.length})
          </button>
          <button
            onClick={() => setActiveTab("inProgress")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === "inProgress"
                ? "bg-blue-600 text-white shadow-xs"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
            }`}
          >
            In Progress ({inProgressCount})
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === "completed"
                ? "bg-blue-600 text-white shadow-xs"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
            }`}
          >
            Completed ({completedCount})
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 animate-pulse"
            >
              <div className="aspect-video bg-slate-100 rounded-xl" />
              <div className="space-y-2">
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Main Enrolled Courses Grid */}
      {!isLoading && finalFilteredCourses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {finalFilteredCourses.map(({ enrollmentId, course, overallProgress, completedLessonsCount, totalLessons, nextLesson, lastLessonId, isCompleted, completedAt }) => {
            const targetLessonId = nextLesson?.id || lastLessonId;
            const targetLearnHref = targetLessonId
              ? `/dashboard/courses/${course.id}/learn?lessonId=${targetLessonId}`
              : `/dashboard/courses/${course.id}/learn`;

            return (
              <div
                key={enrollmentId}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Thumbnail Header */}
                  <div className="relative aspect-video w-full bg-slate-100 overflow-hidden group">
                    {course.thumbnailUrl && !imageError ? (
                      <Image
                        src={course.thumbnailUrl}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        unoptimized
                        onError={() => setImageError(true)}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white">
                        <BookOpen className="w-10 h-10 opacity-90" />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Link
                        href={targetLearnHref}
                        className="w-12 h-12 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform"
                      >
                        <PlayCircle className="w-7 h-7 fill-blue-600 text-white" />
                      </Link>
                    </div>

                    {/* Category Badge */}
                    {course.category && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider bg-white/90 backdrop-blur-xs text-slate-800 rounded-lg shadow-xs">
                        {course.category.name}
                      </span>
                    )}

                    {isCompleted && (
                      <div className="absolute top-3 right-3">
                        <CompletedBadge completionDate={completedAt} size="sm" />
                      </div>
                    )}
                  </div>

                  {/* Content Info */}
                  <div className="px-5 space-y-2">
                    <h3 className="text-base font-bold text-slate-900 line-clamp-1">
                      <Link
                        href={targetLearnHref}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {course.title}
                      </Link>
                    </h3>

                    {course.creator && (
                      <p className="text-xs text-slate-500 font-medium">
                        By{" "}
                        <Link
                          href={`/student/creators/${course.creator.id}`}
                          className="text-slate-700 font-semibold hover:text-blue-600 transition-colors"
                        >
                          {course.creator.name}
                        </Link>
                      </p>
                    )}

                    {/* Progress Indicator */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500 font-medium">
                          {completedLessonsCount} / {totalLessons} lessons completed
                        </span>
                        <span className={cn("font-bold", isCompleted ? "text-emerald-600" : "text-blue-600")}>
                          {overallProgress}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-300",
                            isCompleted ? "bg-emerald-500" : "bg-blue-600"
                          )}
                          style={{ width: `${overallProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Button */}
                <div className="p-5 pt-4 border-t border-slate-100 mt-4">
                  {isCompleted || overallProgress === 100 ? (
                    <Link
                      href={targetLearnHref}
                      className="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-xl transition-colors shadow-xs"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Revisit Course</span>
                    </Link>
                  ) : (
                    <Link
                      href={targetLearnHref}
                      className="w-full inline-flex items-center justify-center gap-2 h-10 px-4 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-xs"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>Continue Learning</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty Filter State */}
      {!isLoading && courses.length > 0 && finalFilteredCourses.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
          <p className="text-sm font-bold text-slate-900">No courses match your filter</p>
          <button
            onClick={() => {
              setActiveTab("all");
              setSearchQuery("");
            }}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Zero Enrollments State */}
      {!isLoading && courses.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center max-w-lg mx-auto space-y-4 my-8">
          <div className="w-16 h-16 rounded-3xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
            <GraduationCap className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">No Enrolled Courses Yet</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              You haven&apos;t enrolled in any courses yet. Browse our published courses to start learning!
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/dashboard/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Explore All Courses</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
