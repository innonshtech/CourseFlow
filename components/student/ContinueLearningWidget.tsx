"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, BookOpen, ArrowRight, CheckCircle2 } from "lucide-react";

interface ContinueLearningWidgetProps {
  data: {
    enrollmentId: string;
    courseId: string;
    courseTitle: string;
    courseSlug: string;
    thumbnailUrl: string | null;
    categoryName: string;
    progressPercentage: number;
    completedCount: number;
    totalLessons: number;
    nextLesson: {
      id: string;
      title: string;
      order: number;
    } | null;
  } | null;
}

export function ContinueLearningWidget({ data }: ContinueLearningWidgetProps) {
  const [imageError, setImageError] = useState(false);

  if (!data) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">No Active Course in Progress</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            Enroll in a course today to start learning and tracking your progress here.
          </p>
        </div>
        <Link
          href="/dashboard/courses"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
        >
          <span>Browse Catalog</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  const { courseId, courseTitle, thumbnailUrl, categoryName, progressPercentage, completedCount, totalLessons, nextLesson } = data;
  const targetUrl = `/dashboard/courses/${courseId}/learn${nextLesson ? `?lessonId=${nextLesson.id}` : ""}`;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Continue Learning
          </h3>
        </div>
        <Link
          href="/dashboard/my-learning"
          className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          My Courses <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
        <div className="flex items-center gap-4 min-w-0">
          <div className="relative w-20 h-14 sm:w-24 sm:h-16 rounded-lg bg-slate-200 overflow-hidden shrink-0">
            {thumbnailUrl && !imageError ? (
              <Image
                src={thumbnailUrl}
                alt={courseTitle}
                fill
                className="object-cover"
                unoptimized
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                <BookOpen className="w-5 h-5" />
              </div>
            )}
          </div>

          <div className="min-w-0 space-y-1">
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-100 text-blue-700 rounded-md">
              {categoryName}
            </span>
            <h4 className="text-sm font-bold text-slate-900 truncate max-w-xs sm:max-w-md">
              {courseTitle}
            </h4>
            {nextLesson && (
              <p className="text-xs text-slate-500 font-medium truncate">
                Next: <span className="text-slate-800 font-semibold">Lesson {nextLesson.order} - {nextLesson.title}</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto shrink-0">
          <div className="w-full sm:w-44 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
              <span>Progress</span>
              <span className="text-blue-600 font-bold">{progressPercentage}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                style={{ width: `${progressPercentage}%` }}
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
              />
            </div>
            <p className="text-[10px] text-slate-400 font-medium text-right">
              {completedCount} of {totalLessons} lessons completed
            </p>
          </div>

          <Link
            href={targetUrl}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl shadow-xs transition-colors ${
              progressPercentage === 100
                ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {progressPercentage === 100 ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Revisit Course</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Resume Course</span>
              </>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
}
