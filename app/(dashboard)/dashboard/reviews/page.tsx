"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { Star, Loader2, BookOpen, MessageSquare, ArrowRight } from "lucide-react";
import { ApiResponse } from "@/types/api";

interface ReviewItem {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  course: {
    id: string;
    title: string;
    thumbnailUrl: string | null;
  };
}

export default function StudentReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get<ApiResponse<{ reviews: ReviewItem[] }>>("/api/reviews")
      .then((res) => {
        if (res.data?.data?.reviews) {
          setReviews(res.data.data.reviews);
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
          <div className="h-11 w-11 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <Star className="w-6 h-6 fill-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                My Course Reviews
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-700">
                {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Ratings and feedback you have submitted for completed courses.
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
          <p className="text-xs font-semibold text-slate-600">Loading submitted reviews...</p>
        </div>
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto space-y-4 my-8">
          <div className="w-16 h-16 rounded-3xl bg-amber-50 border border-amber-100 text-amber-500 flex items-center justify-center mx-auto">
            <MessageSquare className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">No Reviews Submitted Yet</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              When you complete course lessons, you can submit star ratings and feedback for your instructors here.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/dashboard/my-learning"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <span>Go to My Learning</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">
                  {r.course?.title || "Course Review"}
                </h3>
                <div className="flex items-center gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${star <= r.rating ? "fill-amber-400" : "text-slate-200"}`}
                    />
                  ))}
                </div>
              </div>

              {r.comment && (
                <p className="text-sm text-slate-600 italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                  &ldquo;{r.comment}&rdquo;
                </p>
              )}

              <div className="flex items-center justify-between pt-2 text-xs text-slate-400 border-t border-slate-100">
                <span>Submitted on {new Date(r.createdAt).toLocaleDateString()}</span>
                {r.course?.id && (
                  <Link
                    href={`/dashboard/courses/${r.course.id}`}
                    className="font-bold text-blue-600 hover:underline flex items-center gap-1"
                  >
                    View Course <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
