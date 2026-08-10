import React from "react";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Skeleton({ className = "", ...props }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-2xl bg-slate-200/80 ${className}`}
      {...props}
    />
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs space-y-4 animate-pulse">
      <div className="w-full h-40 bg-slate-200 rounded-2xl" />
      <div className="space-y-2">
        <div className="h-4 w-3/4 bg-slate-200 rounded-lg" />
        <div className="h-3 w-1/2 bg-slate-200 rounded-lg" />
      </div>
      <div className="flex items-center justify-between pt-2">
        <div className="h-5 w-16 bg-slate-200 rounded-full" />
        <div className="h-5 w-20 bg-slate-200 rounded-lg" />
      </div>
    </div>
  );
}

export function TableRowSkeleton({ cols = 5 }: { cols?: number }) {
  return (
    <tr className="animate-pulse border-b border-slate-100">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="py-4 px-4">
          <div className="h-4 bg-slate-200 rounded-md w-full" />
        </td>
      ))}
    </tr>
  );
}

export function CommunityFeedSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 animate-pulse shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="h-4 w-32 bg-slate-200 rounded-md" />
              <div className="h-3 w-20 bg-slate-200 rounded-md" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-5 w-2/3 bg-slate-200 rounded-lg" />
            <div className="h-4 w-full bg-slate-200 rounded-lg" />
            <div className="h-4 w-4/5 bg-slate-200 rounded-lg" />
          </div>
          <div className="flex justify-between items-center pt-2">
            <div className="h-6 w-16 bg-slate-200 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="h-36 bg-slate-200 rounded-3xl w-full" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="h-4 w-20 bg-slate-200 rounded" />
            <div className="h-7 w-16 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
      <div className="h-64 bg-white border border-slate-200 rounded-3xl p-6" />
    </div>
  );
}

export function AnalyticsSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-white border border-slate-200 rounded-3xl p-5 space-y-3">
            <div className="h-4 w-24 bg-slate-200 rounded" />
            <div className="h-8 w-20 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
      <div className="h-72 bg-white border border-slate-200 rounded-3xl p-6" />
      <div className="h-64 bg-white border border-slate-200 rounded-3xl p-6" />
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-pulse">
      <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-slate-200" />
          <div className="space-y-2">
            <div className="h-6 w-48 bg-slate-200 rounded-lg" />
            <div className="h-4 w-32 bg-slate-200 rounded-lg" />
          </div>
        </div>
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="h-10 bg-slate-200 rounded-xl" />
          <div className="h-10 bg-slate-200 rounded-xl" />
          <div className="h-24 bg-slate-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
