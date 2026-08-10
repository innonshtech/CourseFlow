"use client";

import React from "react";
import { Star } from "lucide-react";
import { RatingDistribution } from "@/types/review";
import { StarRating } from "@/components/review/StarRating";
import { cn } from "@/lib/utils";

interface RatingSummaryProps {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: RatingDistribution;
  className?: string;
}

export function RatingSummary({
  averageRating,
  totalReviews,
  ratingDistribution,
  className,
}: RatingSummaryProps) {
  const starsList = [5, 4, 3, 2, 1] as const;

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center",
        className
      )}
    >
      {/* Left Column: Big Average Rating */}
      <div className="md:col-span-4 text-center md:text-left flex flex-col items-center md:items-start justify-center border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-6 space-y-2">
        <span className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          {averageRating > 0 ? averageRating.toFixed(1) : "0.0"}
        </span>

        <StarRating rating={averageRating} size="lg" />

        <p className="text-xs text-slate-500 font-medium">
          Based on {totalReviews} verified {totalReviews === 1 ? "review" : "reviews"}
        </p>
      </div>

      {/* Right Column: 5-Star Distribution Bars */}
      <div className="md:col-span-8 space-y-2.5">
        {starsList.map((star) => {
          const count = ratingDistribution[star] || 0;
          const percentage = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;

          return (
            <div key={star} className="flex items-center gap-3 text-xs">
              <span className="w-8 text-right font-bold text-slate-700 shrink-0">
                {star} ★
              </span>

              {/* Progress Bar Container */}
              <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <span className="w-12 text-right text-slate-400 font-medium shrink-0">
                {percentage}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
