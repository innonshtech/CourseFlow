"use client";

import React from "react";
import { Award, BookOpen } from "lucide-react";
import { formatCurrency } from "@/utils/currency";

interface PopularCoursesChartProps {
  data: Array<{ title: string; enrollments: number; revenue: number }>;
}

export function PopularCoursesChart({ data }: PopularCoursesChartProps) {
  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <div className="bg-white rounded-xl border border-slate-900/10 p-5 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center font-bold text-xs">
            <Award className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Revenue by Course</h3>
            <p className="text-[11px] text-slate-500">Gross revenue breakdown by course</p>
          </div>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="py-8 text-center space-y-1 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <p className="text-xs font-semibold text-slate-600">No course revenue data logged</p>
          <p className="text-[11px] text-slate-400">Publish courses to view revenue metrics.</p>
        </div>
      ) : (
        <div className="space-y-3.5 pt-1">
          {data.map((course, idx) => {
            const percentage = Math.max(Math.round((course.revenue / maxRevenue) * 100), 6);

            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-800 font-semibold truncate max-w-[200px] sm:max-w-[280px] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    {course.title}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-medium text-slate-500">
                      {course.enrollments} Students
                    </span>
                    <span className="text-xs font-extrabold text-slate-900">
                      {formatCurrency(course.revenue)}
                    </span>
                  </div>
                </div>

                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${percentage}%` }}
                    className="h-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500 rounded-full transition-all duration-500"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
