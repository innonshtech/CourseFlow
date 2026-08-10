"use client";

import React from "react";
import { CheckCircle2, Clock, BookOpen, Sparkles, Award } from "lucide-react";
import { ProgressBar } from "@/components/progress/ProgressBar";
import { CompletedBadge } from "@/components/progress/CompletedBadge";
import { cn } from "@/lib/utils";

interface CourseProgressSummaryProps {
  overallProgress: number;
  completedLessonsCount: number;
  totalLessons: number;
  lessonsRemaining: number;
  isCompleted: boolean;
  completedAt?: string | Date | null;
  className?: string;
}

export function CourseProgressSummary({
  overallProgress,
  completedLessonsCount,
  totalLessons,
  lessonsRemaining,
  isCompleted,
  completedAt,
  className,
}: CourseProgressSummaryProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4",
        className
      )}
    >
      {/* Header & Badge */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Course Progress
            </h4>
            <p className="text-[11px] text-slate-500">
              {completedLessonsCount} of {totalLessons} modules completed
            </p>
          </div>
        </div>

        {isCompleted && (
          <CompletedBadge completionDate={completedAt} size="sm" />
        )}
      </div>

      {/* Main Progress Bar */}
      <ProgressBar progress={overallProgress} size="md" showLabel />

      {/* Detailed Metrics Grid */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            Completed
          </span>
          <span className="text-sm font-extrabold text-slate-900 mt-0.5 block">
            {completedLessonsCount}
          </span>
        </div>

        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            Remaining
          </span>
          <span className="text-sm font-extrabold text-slate-900 mt-0.5 block">
            {lessonsRemaining}
          </span>
        </div>

        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            Overall %
          </span>
          <span
            className={cn(
              "text-sm font-extrabold mt-0.5 block",
              isCompleted ? "text-emerald-600" : "text-blue-600"
            )}
          >
            {overallProgress}%
          </span>
        </div>
      </div>
    </div>
  );
}
