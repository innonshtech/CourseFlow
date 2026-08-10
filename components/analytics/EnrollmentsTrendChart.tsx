"use client";

import React from "react";
import { Users } from "lucide-react";

interface EnrollmentsTrendChartProps {
  data: Array<{ label: string; enrollments: number }>;
}

export function EnrollmentsTrendChart({ data }: EnrollmentsTrendChartProps) {
  const maxEnrollments = Math.max(...data.map((d) => d.enrollments), 10);

  return (
    <div className="bg-white rounded-xl border border-slate-900/10 p-5 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold text-xs">
            <Users className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Monthly Enrollments</h3>
            <p className="text-[11px] text-slate-500">Student enrollment registration trend</p>
          </div>
        </div>
      </div>

      {data.length === 0 || data.every((d) => d.enrollments === 0) ? (
        <div className="py-8 text-center space-y-1 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <p className="text-xs font-semibold text-slate-600">No monthly enrollments logged</p>
          <p className="text-[11px] text-slate-400">
            Enrollments will be tracked here as students join your courses.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="h-44 flex items-end justify-between gap-2 sm:gap-3 pt-4 px-1">
            {data.map((item, idx) => {
              const heightPercent = Math.max(Math.round((item.enrollments / maxEnrollments) * 100), 6);

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 group relative">
                  {/* Tooltip on hover */}
                  <div className="absolute -top-9 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md pointer-events-none whitespace-nowrap z-10">
                    {item.enrollments} {item.enrollments === 1 ? "student" : "students"}
                  </div>

                  {/* Bar */}
                  <div className="w-full bg-slate-100 rounded-t-lg h-full flex items-end overflow-hidden p-0.5">
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className="w-full bg-gradient-to-t from-blue-600 to-indigo-400 rounded-t transition-all duration-300 group-hover:brightness-110"
                    />
                  </div>

                  {/* Month Label */}
                  <span className="text-[10px] font-semibold text-slate-500 group-hover:text-slate-900 transition-colors">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100 font-medium">
            <span>0 students</span>
            <span>Peak: {maxEnrollments} students</span>
          </div>
        </div>
      )}
    </div>
  );
}
