"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Edit3, Trash2, User, Clock } from "lucide-react";
import { Review } from "@/types/review";
import { StarRating } from "@/components/review/StarRating";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ReviewItemProps {
  review: Review;
  currentUserId?: string;
  onEdit?: (review: Review) => void;
  onDelete?: (reviewId: string) => void;
  className?: string;
}

export function ReviewItem({
  review,
  currentUserId,
  onEdit,
  onDelete,
  className,
}: ReviewItemProps) {
  const isAuthor = currentUserId && currentUserId === review.userId;
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const formattedDate = new Date(review.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3 transition-all hover:border-slate-300",
        className
      )}
    >
      {/* Header: User Avatar, Name, Date & Author Action Triggers */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold text-sm flex items-center justify-center overflow-hidden relative shrink-0 border border-blue-200/60">
            {review.user.profileImage ? (
              <Image
                src={review.user.profileImage}
                alt={review.user.name}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              review.user.name.charAt(0).toUpperCase()
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                {review.user.name}
              </h4>
              {isAuthor && (
                <span className="px-2 py-0.5 text-[9px] font-extrabold bg-blue-50 text-blue-700 rounded-md uppercase">
                  Your Review
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <StarRating rating={review.rating} size="sm" />
              <span className="text-[11px] text-slate-400 font-medium">
                {formattedDate}
              </span>
            </div>
          </div>
        </div>

        {/* Author Action Triggers */}
        {isAuthor && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onEdit?.(review)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              title="Edit Review"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setShowConfirmDelete(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
              title="Delete Review"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Review Comment */}
      {review.comment && (
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line pt-1">
          {review.comment}
        </p>
      )}

      {/* Confirm Delete Dialog */}
      {showConfirmDelete && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl space-y-2 text-xs">
          <p className="font-semibold text-red-900">
            Are you sure you want to delete this review?
          </p>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowConfirmDelete(false)}
              className="h-7 text-[11px]"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={() => {
                setShowConfirmDelete(false);
                onDelete?.(review.id);
              }}
              className="h-7 text-[11px]"
            >
              Confirm Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
