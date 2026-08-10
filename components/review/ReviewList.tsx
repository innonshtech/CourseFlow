"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Star, Plus, MessageSquare, ArrowUpDown, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Review, CourseReviewsResponse } from "@/types/review";
import { reviewClientService } from "@/services/review";
import { RatingSummary } from "@/components/review/RatingSummary";
import { ReviewForm } from "@/components/review/ReviewForm";
import { ReviewItem } from "@/components/review/ReviewItem";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ReviewListProps {
  courseId: string;
  isEnrolled?: boolean;
  className?: string;
}

export function ReviewList({
  courseId,
  isEnrolled = false,
  className,
}: ReviewListProps) {
  const { user } = useAuth();
  const isStudent = user?.role === Role.STUDENT;

  const [reviewsData, setReviewsData] = useState<CourseReviewsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sort, setSort] = useState<"newest" | "highest" | "lowest">("newest");
  const [page, setPage] = useState(1);

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  const fetchReviews = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await reviewClientService.getCourseReviews(courseId, {
        sort,
        page,
        limit: 5,
      });
      if (res.data) {
        setReviewsData(res.data);
      }
    } catch {
      toast.error("Failed to load course reviews");
    } finally {
      setIsLoading(false);
    }
  }, [courseId, sort, page]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleCreateSuccess = () => {
    setShowForm(false);
    setEditingReview(null);
    fetchReviews();
  };

  const handleEditReview = (review: Review) => {
    setEditingReview(review);
    setShowForm(true);
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      const res = await reviewClientService.deleteReview(reviewId);
      if (res.success) {
        toast.success("Review deleted successfully");
        fetchReviews();
      }
    } catch {
      toast.error("Failed to delete review");
    }
  };

  if (isLoading && !reviewsData) {
    return (
      <div className={cn("py-12 text-center text-slate-400 flex flex-col items-center", className)}>
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
        <p className="text-xs font-semibold text-slate-600">Loading student reviews...</p>
      </div>
    );
  }

  const { reviews = [], total = 0, totalPages = 1, averageRating = 0, ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, userReview = null } = reviewsData || {};

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
            <span>Student Reviews & Ratings</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {total} {total === 1 ? "review" : "reviews"} from verified enrolled students
          </p>
        </div>

        {/* Action Button: Write / Edit Review (Enrolled Students Only) */}
        {isStudent && isEnrolled && !showForm && (
          <Button
            size="sm"
            onClick={() => {
              if (userReview) {
                setEditingReview(userReview);
              } else {
                setEditingReview(null);
              }
              setShowForm(true);
            }}
            className="h-10 text-xs font-bold shrink-0"
          >
            {userReview ? (
              <>
                <Star className="w-4 h-4 mr-1.5 fill-white" />
                <span>Edit Your Review</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-1.5" />
                <span>Write a Review</span>
              </>
            )}
          </Button>
        )}
      </div>

      {/* Review Form Modal/Inline */}
      {showForm && (
        <ReviewForm
          courseId={courseId}
          existingReview={editingReview}
          onSuccess={handleCreateSuccess}
          onCancel={() => {
            setShowForm(false);
            setEditingReview(null);
          }}
        />
      )}

      {/* Rating Breakdown Summary */}
      <RatingSummary
        averageRating={averageRating}
        totalReviews={total}
        ratingDistribution={ratingDistribution}
      />

      {/* Sorting Control Bar */}
      {total > 0 && (
        <div className="flex items-center justify-between gap-4 pt-2">
          <span className="text-xs font-semibold text-slate-600">
            Showing {reviews.length} of {total} reviews
          </span>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as any);
                setPage(1);
              }}
              className="h-9 px-3 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 outline-none focus:border-blue-500 font-medium"
            >
              <option value="newest">Newest First</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
            </select>
          </div>
        </div>
      )}

      {/* Review Cards List */}
      {isLoading ? (
        <div className="py-12 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-6 h-6 text-blue-600 animate-spin mb-2" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">No Reviews Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            {isEnrolled
              ? "Be the first student to review this course and share your learning feedback!"
              : "There are no student reviews for this course yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <ReviewItem
              key={rev.id}
              review={rev}
              currentUserId={user?.id}
              onEdit={handleEditReview}
              onDelete={handleDeleteReview}
            />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 bg-white rounded-2xl border border-slate-200 shadow-2xs text-xs">
          <span className="text-slate-500 font-medium">
            Page <span className="font-bold text-slate-900">{page}</span> of{" "}
            <span className="font-bold text-slate-900">{totalPages}</span>
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1 || isLoading}
              onClick={() => setPage((p) => p - 1)}
              className="h-8 text-xs"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages || isLoading}
              onClick={() => setPage((p) => p + 1)}
              className="h-8 text-xs"
            >
              Next <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
