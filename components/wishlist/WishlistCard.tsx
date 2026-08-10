"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, BookOpen, Trash2, ArrowRight, Eye } from "lucide-react";
import { Course } from "@/types/course";
import { useWishlist } from "@/context/WishlistContext";
import { Button } from "@/components/ui/Button";

interface WishlistCardProps {
  course: Course;
}

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/utils/currency";

export function WishlistCard({ course }: WishlistCardProps) {
  const { removeFromWishlist } = useWishlist();
  const { moveFromWishlistToCart, isInCart } = useCart();
  const [isRemoving, setIsRemoving] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const isFree = course.price === 0;
  const hasDiscount =
    course.discountPrice !== null &&
    course.discountPrice !== undefined &&
    course.discountPrice < course.price;
  const currentPrice = hasDiscount ? course.discountPrice : course.price;

  const handleRemove = async () => {
    setIsRemoving(true);
    try {
      await removeFromWishlist(course.id);
    } finally {
      setIsRemoving(false);
      setShowConfirm(false);
    }
  };

  const handleMoveToCart = async () => {
    setIsMoving(true);
    try {
      await moveFromWishlistToCart(course.id);
    } finally {
      setIsMoving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden flex flex-col justify-between h-full">
      <div className="space-y-4">
        {/* Thumbnail Header */}
        <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
          {course.thumbnailUrl && !imageError ? (
            <Image
              src={course.thumbnailUrl}
              alt={course.title}
              fill
              className="object-cover"
              unoptimized
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 flex flex-col items-center justify-center p-4 text-white text-center">
              <BookOpen className="w-8 h-8 mb-1.5 opacity-90" />
              <span className="text-xs font-bold line-clamp-1 opacity-90">{course.title}</span>
            </div>
          )}

          {/* Category Badge */}
          {course.category && (
            <div className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-white/90 text-blue-700 backdrop-blur-xs shadow-xs border border-slate-200/60">
              {course.category.name}
            </div>
          )}

          {/* Quick Remove Button overlay */}
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            disabled={isRemoving}
            title="Remove from Wishlist"
            className="absolute top-2.5 right-2.5 z-10 p-2 rounded-full bg-white/90 text-slate-400 hover:text-red-600 hover:bg-white border border-slate-200/60 transition-colors shadow-xs"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Card Body */}
        <div className="px-5 space-y-3">
          {/* Rating Row */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 font-bold text-slate-800">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{course.averageRating > 0 ? course.averageRating.toFixed(1) : "New"}</span>
              {course.totalStudents > 0 && (
                <span className="text-slate-400 font-normal text-[11px]">({course.totalStudents})</span>
              )}
            </div>

            <span className="text-[11px] font-semibold text-slate-500 capitalize">
              {course.level.toLowerCase()}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
            {course.title}
          </h3>

          {/* Creator Profile */}
          {course.creator && (
            <div className="flex items-center gap-2 pt-1">
              <div className="w-5 h-5 rounded-full bg-slate-200 overflow-hidden relative shrink-0">
                {course.creator.profileImage ? (
                  <Image
                    src={course.creator.profileImage}
                    alt={course.creator.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full bg-blue-600 text-white text-[9px] font-bold flex items-center justify-center">
                    {course.creator.name.charAt(0)}
                  </div>
                )}
              </div>
              <span className="text-xs text-slate-500 font-medium truncate">
                {course.creator.name}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Footer & Actions */}
      <div className="p-5 pt-4 border-t border-slate-100 mt-4 space-y-3">
        {/* Price Row */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">Price</span>
          <div>
            {isFree ? (
              <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-wider">
                Free
              </span>
            ) : (
              <div className="flex items-center gap-1.5">
                {hasDiscount && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatPrice(course.price)}
                  </span>
                )}
                <span className="text-sm font-bold text-slate-900">
                  {formatPrice(currentPrice)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <Button
            variant="primary"
            size="sm"
            fullWidth
            onClick={handleMoveToCart}
            isLoading={isMoving}
            disabled={isInCart(course.id)}
            className="text-xs font-bold"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{isInCart(course.id) ? "Already in Cart" : "Move to Cart"}</span>
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowConfirm(true)}
              isLoading={isRemoving}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200 text-xs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove</span>
            </Button>

            <Link
              href={`/dashboard/courses/${course.id}`}
              className="inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors"
            >
              <span>View Course</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog Modal */}
      {showConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs"
          onClick={() => setShowConfirm(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl p-6 max-w-sm w-full shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-base font-bold text-slate-900">Remove from Wishlist?</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to remove &ldquo;<span className="font-semibold">{course.title}</span>&rdquo; from your wishlist?
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowConfirm(false)}
                disabled={isRemoving}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleRemove}
                isLoading={isRemoving}
              >
                Confirm Remove
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
