"use client";

import React from "react";
import Image from "next/image";
import { Star, MessageSquare, Calendar, BookOpen } from "lucide-react";

interface ReviewItem {
  id: string;
  studentName: string;
  studentImage: string | null;
  courseTitle: string;
  rating: number;
  comment: string | null;
  createdAt: Date;
}

interface CreatorRecentReviewsProps {
  reviews: ReviewItem[];
}

export function CreatorRecentReviews({ reviews }: CreatorRecentReviewsProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xs">
              <MessageSquare className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Recent Student Reviews</h3>
          </div>
          <p className="text-xs text-slate-500">Latest feedback left by learners on your courses</p>
        </div>
        <span className="px-2.5 py-1 bg-amber-50 text-amber-700 font-bold text-xs rounded-full border border-amber-100">
          {reviews.length} Recent
        </span>
      </div>

      {reviews.length === 0 ? (
        <div className="py-10 text-center space-y-2 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <MessageSquare className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-xs font-semibold text-slate-600">No reviews submitted yet</p>
          <p className="text-[11px] text-slate-400">Reviews left by enrolled students will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center overflow-hidden relative shrink-0">
                    {r.studentImage ? (
                      <Image src={r.studentImage} alt={r.studentName} fill className="object-cover" unoptimized />
                    ) : (
                      r.studentName.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{r.studentName}</p>
                    <p className="text-[10px] text-slate-500 truncate flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{r.courseTitle}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3.5 h-3.5 ${
                        star <= r.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {r.comment && (
                <p className="text-xs text-slate-600 leading-relaxed italic pl-11">
                  &ldquo;{r.comment}&rdquo;
                </p>
              )}

              <div className="flex items-center justify-end text-[10px] text-slate-400 font-medium gap-1">
                <Calendar className="w-3 h-3" />
                <span>{new Date(r.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
