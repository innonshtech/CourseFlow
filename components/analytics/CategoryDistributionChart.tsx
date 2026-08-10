"use client";

import React from "react";
import { Layers, PieChart } from "lucide-react";

interface CategoryDistributionChartProps {
  data: Array<{ categoryName: string; count: number; percentage: number }>;
}

const colorVariants = [
  { bg: "bg-blue-500", text: "text-blue-600", lightBg: "bg-blue-50" },
  { bg: "bg-purple-500", text: "text-purple-600", lightBg: "bg-purple-50" },
  { bg: "bg-emerald-500", text: "text-emerald-600", lightBg: "bg-emerald-50" },
  { bg: "bg-amber-500", text: "text-amber-600", lightBg: "bg-amber-50" },
  { bg: "bg-rose-500", text: "text-rose-600", lightBg: "bg-rose-50" },
  { bg: "bg-indigo-500", text: "text-indigo-600", lightBg: "bg-indigo-50" },
];

export function CategoryDistributionChart({ data }: CategoryDistributionChartProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Category Distribution</h3>
          </div>
          <p className="text-xs text-slate-500">Spread of your course portfolio across topics</p>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="py-8 text-center space-y-1 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <p className="text-xs font-semibold text-slate-600">No categories assigned</p>
          <p className="text-[11px] text-slate-400">Categorize your courses to view distribution.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Segment Progress Bar */}
          <div className="h-4 w-full bg-slate-100 rounded-full flex overflow-hidden p-0.5 gap-0.5">
            {data.map((cat, idx) => {
              const color = colorVariants[idx % colorVariants.length];
              return (
                <div
                  key={idx}
                  style={{ width: `${Math.max(cat.percentage, 5)}%` }}
                  className={`h-full ${color.bg} transition-all duration-500`}
                  title={`${cat.categoryName}: ${cat.count} courses (${cat.percentage}%)`}
                />
              );
            })}
          </div>

          {/* Category List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {data.map((cat, idx) => {
              const color = colorVariants[idx % colorVariants.length];
              return (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-3 h-3 rounded-full shrink-0 ${color.bg}`} />
                    <span className="text-xs font-semibold text-slate-800 truncate">
                      {cat.categoryName}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-slate-900">{cat.count} courses</span>
                    <span className="text-[10px] text-slate-400 block font-medium">
                      {cat.percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
