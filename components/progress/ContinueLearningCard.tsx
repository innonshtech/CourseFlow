"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, PlayCircle, ArrowRight, BookOpen, Loader2, CheckCircle2 } from "lucide-react";
import { EnrolledCourseProgressItem } from "@/types/progress";
import { ProgressBar } from "@/components/progress/ProgressBar";
import { CompletedBadge } from "@/components/progress/CompletedBadge";
import { cn } from "@/lib/utils";

interface ContinueLearningCardProps {
  item: EnrolledCourseProgressItem | null;
  isLoading?: boolean;
  className?: string;
}

export function ContinueLearningCard({
  item,
  isLoading = false,
  className,
}: ContinueLearningCardProps) {
  if (isLoading) {
    return (
      <div className={cn("bg-slate-900 rounded-3xl p-8 text-white animate-pulse space-y-4", className)}>
        <div className="h-4 bg-slate-800 rounded w-1/4" />
        <div className="h-7 bg-slate-800 rounded w-3/4" />
        <div className="h-3 bg-slate-800 rounded w-1/2" />
        <div className="h-10 bg-slate-800 rounded-2xl w-40 mt-4" />
      </div>
    );
  }

  if (!item) {
    return null;
  }

  const { course, overallProgress, nextLesson, isCompleted, completedAt } = item;

  // The last incomplete or target lesson link
  const lessonTargetId = nextLesson?.id || item.lastLessonId;
  const resumeHref = lessonTargetId
    ? `/dashboard/courses/${course.id}/learn?lessonId=${lessonTargetId}`
    : `/dashboard/courses/${course.id}/learn`;

  return (
    <div
      className={cn(
        "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6",
        className
      )}
    >
      <div className="space-y-3.5 z-10 max-w-xl">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-200">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>{isCompleted || overallProgress === 100 ? "Course Completed" : "Continue Learning"}</span>
          {(isCompleted || overallProgress === 100) && <CompletedBadge completionDate={completedAt} size="sm" />}
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight line-clamp-1">
          {course.title}
        </h2>

        {!isCompleted && overallProgress < 100 && nextLesson ? (
          <p className="text-xs text-blue-100 flex items-center gap-1.5 font-medium">
            <PlayCircle className="w-4 h-4 text-amber-300 shrink-0" />
            <span>
              Next Up: Lesson {nextLesson.order} — {nextLesson.title}
            </span>
          </p>
        ) : (isCompleted || overallProgress === 100) ? (
          <p className="text-xs text-emerald-100 font-medium">
            You have successfully completed all lessons in this course!
          </p>
        ) : null}

        {/* Progress Bar */}
        <div className="space-y-1.5 pt-1 max-w-md">
          <div className="flex justify-between text-xs font-semibold text-blue-100">
            <span>Overall Completion</span>
            <span className="font-bold text-white">{overallProgress}%</span>
          </div>
          <div className="w-full h-2.5 bg-blue-900/50 rounded-full overflow-hidden border border-white/10">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="z-10 shrink-0">
        <Link
          href={resumeHref}
          className={cn(
            "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-xs transition-colors shadow-lg shadow-black/10",
            isCompleted || overallProgress === 100
              ? "bg-emerald-500/20 backdrop-blur-xs text-white border border-emerald-400/40 hover:bg-emerald-500/30"
              : "bg-white text-blue-700 hover:bg-blue-50"
          )}
        >
          {isCompleted || overallProgress === 100 ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>Revisit Course</span>
            </>
          ) : (
            <>
              <PlayCircle className="w-4 h-4" />
              <span>Resume Course</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Link>
      </div>
    </div>
  );
}
