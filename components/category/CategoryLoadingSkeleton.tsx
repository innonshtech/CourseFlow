import React from "react";

export function CategoryLoadingSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm animate-pulse">
      <div className="flex items-center gap-4 px-6 py-3.5 bg-slate-50 border-b border-slate-200">
        <div className="h-3 bg-slate-200 rounded w-28" />
        <div className="h-3 bg-slate-200 rounded w-40 ml-auto" />
        <div className="h-3 bg-slate-200 rounded w-16" />
        <div className="h-3 bg-slate-200 rounded w-24" />
        <div className="h-3 bg-slate-200 rounded w-14" />
      </div>

      <div className="divide-y divide-slate-100">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-6 py-4">
            <div className="h-4 bg-slate-200 rounded w-36" />
            <div className="h-4 bg-slate-100 rounded flex-1 max-w-xs" />
            <div className="h-5 bg-emerald-100 rounded-full w-12" />
            <div className="h-4 bg-slate-100 rounded w-24" />
            <div className="flex items-center gap-2 ml-auto">
              <div className="h-7 bg-slate-100 rounded-lg w-14" />
              <div className="h-7 bg-red-50 rounded-lg w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
