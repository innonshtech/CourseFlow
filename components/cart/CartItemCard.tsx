"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, BookOpen, Trash2, ArrowRight } from "lucide-react";
import { Course } from "@/types/course";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/utils/currency";
import { Button } from "@/components/ui/Button";

interface CartItemCardProps {
  course: Course;
}

export function CartItemCard({ course }: CartItemCardProps) {
  const { removeFromCart, isSelected, toggleSelectCourse } = useCart();
  const [isRemoving, setIsRemoving] = useState(false);
  const [imageError, setImageError] = useState(false);
  const selected = isSelected(course.id);

  const isFree = course.price === 0;
  const hasDiscount =
    course.discountPrice !== null &&
    course.discountPrice !== undefined &&
    course.discountPrice < course.price;
  const currentPrice = hasDiscount ? course.discountPrice : course.price;

  const handleRemove = async () => {
    setIsRemoving(true);
    try {
      await removeFromCart(course.id);
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl border transition-all flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 sm:p-5 shadow-xs ${
        selected ? "border-blue-200 ring-1 ring-blue-500/10" : "border-slate-200/80 hover:border-slate-300 opacity-80"
      }`}
    >
      {/* Checkbox + Thumbnail + Details */}
      <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 items-start sm:items-center flex-1 min-w-0 w-full">
        {/* Selection Checkbox */}
        <label
          className="flex items-center gap-2 cursor-pointer select-none shrink-0 self-start sm:self-center"
          title={selected ? "Deselect course" : "Select course for checkout"}
        >
          <input
            type="checkbox"
            checked={selected}
            onChange={() => toggleSelectCourse(course.id)}
            className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer accent-blue-600"
          />
        </label>

        {/* Thumbnail */}
        <div className="relative aspect-video w-full sm:w-36 rounded-xl bg-slate-100 overflow-hidden shrink-0">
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
            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white">
              <BookOpen className="w-6 h-6 opacity-90" />
            </div>
          )}
        </div>

        {/* Text Info */}
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs">
            {course.category && (
              <span className="px-2 py-0.5 font-semibold text-[10px] bg-blue-50 text-blue-700 rounded-md">
                {course.category.name}
              </span>
            )}
            <span className="text-slate-400">•</span>
            <span className="text-[11px] font-semibold text-slate-500 capitalize">
              {course.level.toLowerCase()}
            </span>
          </div>

          <h3 className="text-sm sm:text-base font-bold text-slate-900 line-clamp-1">
            <Link
              href={`/dashboard/courses/${course.id}`}
              className="hover:text-blue-600 transition-colors"
            >
              {course.title}
            </Link>
          </h3>

          {/* Creator & Rating */}
          <div className="flex items-center gap-4 text-xs text-slate-500 pt-0.5">
            {course.creator && (
              <span className="font-medium text-slate-600">
                By {course.creator.name}
              </span>
            )}

            <div className="flex items-center gap-1 font-bold text-slate-800">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{course.averageRating > 0 ? course.averageRating.toFixed(1) : "New"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing & Actions */}
      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0 gap-3">
        {/* Price display in ₹ */}
        <div className="text-left sm:text-right">
          {isFree ? (
            <span className="text-sm font-extrabold text-emerald-600 uppercase tracking-wider">
              Free
            </span>
          ) : (
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-slate-900">
                {formatPrice(currentPrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-slate-400 line-through">
                  {formatPrice(course.price)}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            isLoading={isRemoving}
            className="text-red-600 hover:bg-red-50 hover:text-red-700 h-8 px-2.5 text-xs"
            title="Remove from Cart"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove</span>
          </Button>

          <Link
            href={`/dashboard/courses/${course.id}`}
            className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"
            title="View Course Details"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
