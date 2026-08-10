"use client";

import React, { useState } from "react";
import { Star, Send, X, AlertCircle, Loader2 } from "lucide-react";
import { Review } from "@/types/review";
import { reviewClientService } from "@/services/review";
import { StarRating } from "@/components/review/StarRating";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ReviewFormProps {
  courseId: string;
  existingReview?: Review | null;
  onSuccess?: () => void;
  onCancel?: () => void;
  className?: string;
}

export function ReviewForm({
  courseId,
  existingReview,
  onSuccess,
  onCancel,
  className,
}: ReviewFormProps) {
  const isEditing = Boolean(existingReview);
  const [rating, setRating] = useState<number>(existingReview?.rating || 5);
  const [comment, setComment] = useState<string>(existingReview?.comment || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (rating < 1 || rating > 5) {
      setError("Please select a rating between 1 and 5 stars.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEditing && existingReview) {
        const res = await reviewClientService.updateReview(existingReview.id, {
          rating,
          comment,
        });
        if (res.success) {
          toast.success("Review updated successfully!");
          onSuccess?.();
        } else {
          setError(res.message || "Failed to update review");
        }
      } else {
        const res = await reviewClientService.createReview({
          courseId,
          rating,
          comment,
        });
        if (res.success) {
          toast.success("Thank you for reviewing this course!");
          onSuccess?.();
        } else {
          setError(res.message || "Failed to submit review");
        }
      }
    } catch (err: any) {
      const message =
        err.response?.data?.message || err.message || "An unexpected error occurred.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 animate-in fade-in zoom-in-95 duration-150",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span>{isEditing ? "Edit Your Review" : "Write a Course Review"}</span>
        </h3>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-xs border border-red-200">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Star Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 block">
          Your Rating <span className="text-red-500">*</span>
        </label>
        <StarRating
          rating={rating}
          interactive
          onChange={(newRating) => setRating(newRating)}
          size="lg"
        />
      </div>

      {/* Comment Field */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-xs">
          <label htmlFor="review-comment" className="font-bold text-slate-700">
            Written Feedback (Optional)
          </label>
          <span className="text-slate-400 font-medium">
            {comment.length} / 1000
          </span>
        </div>
        <textarea
          id="review-comment"
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          maxLength={1000}
          placeholder="Share your learning experience, course structure, instructor style, and key takeaways..."
          className="w-full p-3 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-y"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3 pt-2">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          size="sm"
          isLoading={isSubmitting}
          className="h-10 text-xs font-bold"
        >
          <Send className="w-3.5 h-3.5 mr-1.5" />
          <span>{isEditing ? "Update Review" : "Submit Review"}</span>
        </Button>
      </div>
    </form>
  );
}
