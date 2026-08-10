"use client";

import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Lock,
  PlayCircle,
  Clock,
  BookOpen,
  Eye,
} from "lucide-react";
import { LearningLessonItem } from "@/services/learning";
import { cn } from "@/lib/utils";

interface LessonSidebarProps {
  courseId: string;
  lessons: LearningLessonItem[];
  currentLessonId: string;
  completedLessonIds: string[];
  isEnrolled: boolean;
  progressPercentage: number;
  onSelectLesson?: (lessonId: string) => void;
}

export function LessonSidebar({
  courseId,
  lessons,
  currentLessonId,
  completedLessonIds,
  isEnrolled,
  progressPercentage,
  onSelectLesson,
}: LessonSidebarProps) {
  const completedSet = new Set(completedLessonIds);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-5">
      {/* Header & Progress Bar */}
      <div className="space-y-3 border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Course Content</span>
          </h3>
          <span className="text-xs font-bold text-blue-600">
            {progressPercentage}% Completed
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Lesson List */}
      <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
        {lessons.map((lesson) => {
          const isActive = lesson.id === currentLessonId;
          const isCompleted = completedSet.has(lesson.id);
          const isLocked = !isEnrolled && !lesson.isPreview;

          const content = (
            <div
              className={cn(
                "p-3 rounded-xl border text-xs flex items-center justify-between gap-3 transition-all duration-150 cursor-pointer select-none",
                isActive
                  ? "bg-blue-50 border-blue-200 text-blue-900 font-bold shadow-2xs"
                  : "bg-white border-slate-100 text-slate-700 hover:bg-slate-50 hover:border-slate-200",
                isLocked && "opacity-60 cursor-not-allowed bg-slate-50/60"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Status Icon */}
                <div className="shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                  ) : isActive ? (
                    <PlayCircle className="w-4 h-4 text-blue-600 fill-blue-100" />
                  ) : isLocked ? (
                    <Lock className="w-4 h-4 text-slate-400" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-300" />
                  )}
                </div>

                {/* Lesson Title & Order */}
                <div className="min-w-0">
                  <p className={cn("truncate", isActive && "text-blue-900 font-bold")}>
                    {lesson.order}. {lesson.title}
                  </p>
                  {lesson.duration && (
                    <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-normal">
                      <Clock className="w-3 h-3" /> {lesson.duration} mins
                    </span>
                  )}
                </div>
              </div>

              {/* Badges */}
              <div className="shrink-0 flex items-center gap-1.5">
                {!isEnrolled && lesson.isPreview && (
                  <span className="px-2 py-0.5 text-[9px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200 rounded-md flex items-center gap-0.5">
                    <Eye className="w-3 h-3" /> Preview
                  </span>
                )}
              </div>
            </div>
          );

          if (isLocked) {
            return <div key={lesson.id}>{content}</div>;
          }

          return (
            <Link
              key={lesson.id}
              href={`/dashboard/courses/${courseId}/learn?lessonId=${lesson.id}`}
              onClick={() => onSelectLesson?.(lesson.id)}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
