"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, ArrowRight, PlayCircle, CheckCircle2 } from "lucide-react";

interface MyLearningItem {
  id: string;
  title: string;
  slug: string;
  thumbnailUrl: string | null;
  categoryName: string;
  progressPercentage: number;
  lastLessonId: string | null;
}

interface MyLearningSummaryWidgetProps {
  items: MyLearningItem[];
}

export function MyLearningSummaryWidget({ items }: MyLearningSummaryWidgetProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">My Learning Summary</h3>
          </div>
          <p className="text-xs text-slate-500">Quick access to your enrolled courses</p>
        </div>

        <Link
          href="/dashboard/my-learning"
          className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="py-8 text-center space-y-2 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <p className="text-xs font-semibold text-slate-600">No courses enrolled yet</p>
          <p className="text-[11px] text-slate-400">Explore the course catalog to start your learning journey.</p>
          <Link
            href="/dashboard/courses"
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white font-bold text-xs rounded-lg mt-1"
          >
            Explore Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-14 h-10 rounded-lg bg-slate-200 overflow-hidden shrink-0">
                  {item.thumbnailUrl ? (
                    <Image src={item.thumbnailUrl} alt={item.title} fill className="object-cover" unoptimized />
                  ) : (
                    <div className="w-full h-full bg-blue-600 text-white text-[9px] font-bold flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider">
                    {item.categoryName}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 truncate max-w-[180px] sm:max-w-[240px]">
                    {item.title}
                  </h4>
                  <div className="w-28 h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
                    <div
                      style={{ width: `${item.progressPercentage}%` }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                </div>
              </div>

              <Link
                href={`/dashboard/courses/${item.id}/learn${item.lastLessonId ? `?lessonId=${item.lastLessonId}` : ""}`}
                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors shrink-0"
                title="Open Learning Player"
              >
                <PlayCircle className="w-5 h-5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
