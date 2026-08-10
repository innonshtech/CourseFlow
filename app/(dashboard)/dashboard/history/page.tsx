"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { History, PlayCircle, Loader2, BookOpen, ArrowRight, CheckCircle2 } from "lucide-react";
import { progressClientService } from "@/services/progress";
import { EnrolledCourseProgressItem } from "@/types/progress";

export default function StudentHistoryPage() {
  const [items, setItems] = useState<EnrolledCourseProgressItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    progressClientService
      .getOverallProgress()
      .then((res) => {
        if (res.data) {
          const allCourses = [...res.data.inProgressCourses, ...res.data.completedCourses];
          setItems(allCourses);
        }
      })
      .catch(() => {})
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <History className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Watch & Learning History
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-100 text-blue-700">
                {items.length} {items.length === 1 ? "course" : "courses"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Resume your recently accessed video lessons and active courses.
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/my-learning"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0"
        >
          <BookOpen className="w-4 h-4" />
          <span>My Learning</span>
        </Link>
      </div>

      {/* Content Grid */}
      {isLoading ? (
        <div className="py-24 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
          <p className="text-xs font-semibold text-slate-600">Loading learning history...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto space-y-4 my-8">
          <div className="w-16 h-16 rounded-3xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
            <History className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">No Learning History</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              You haven&apos;t started watching any course lessons yet. Enroll and start watching lessons to track history.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/dashboard/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <span>Explore Catalog</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(({ enrollmentId, course, overallProgress, nextLesson, lastLessonId, isCompleted }) => {
            const targetLessonId = nextLesson?.id || lastLessonId;
            const targetLearnHref = targetLessonId
              ? `/dashboard/courses/${course.id}/learn?lessonId=${targetLessonId}`
              : `/dashboard/courses/${course.id}/learn`;

            return (
              <div
                key={enrollmentId}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:border-blue-300 transition-all"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">
                    <PlayCircle className="w-6 h-6" />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                        {course.category?.name || "Course"}
                      </span>
                      {isCompleted && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Completed
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 truncate">
                      {course.title}
                    </h3>
                    {nextLesson && (
                      <p className="text-xs text-slate-500 font-medium truncate">
                        Next up: <span className="text-slate-800 font-semibold">Lesson {nextLesson.order} - {nextLesson.title}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 justify-between sm:justify-end">
                  <div className="w-28 space-y-1 text-right">
                    <span className="text-xs font-bold text-slate-900 block">{overallProgress}% Done</span>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div style={{ width: `${overallProgress}%` }} className="h-full bg-blue-600 rounded-full" />
                    </div>
                  </div>

                  <Link
                    href={targetLearnHref}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl shadow-xs transition-colors ${
                      isCompleted || overallProgress === 100
                        ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200"
                        : "bg-blue-600 hover:bg-blue-700 text-white"
                    }`}
                  >
                    {isCompleted || overallProgress === 100 ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Revisit Course</span>
                      </>
                    ) : (
                      <>
                        <PlayCircle className="w-4 h-4" />
                        <span>Resume Lesson</span>
                      </>
                    )}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
