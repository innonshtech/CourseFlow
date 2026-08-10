"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, BookOpen, Eye } from "lucide-react";
import { Course } from "@/types/course";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { formatPrice } from "@/utils/currency";
import { useAuth } from "@/hooks/useAuth";

interface CourseCardProps {
  course: Course;
  href?: string;
}

export function CourseCard({ course, href }: CourseCardProps) {
  const { isAuthenticated } = useAuth();
  const [imageError, setImageError] = useState(false);
  const isFree = course.price === 0;
  const hasDiscount = course.discountPrice !== null && course.discountPrice !== undefined && course.discountPrice < course.price;
  const currentPrice = hasDiscount ? course.discountPrice : course.price;
  const defaultTarget = isAuthenticated
    ? `/dashboard/courses/${course.id}`
    : `/login?callbackUrl=${encodeURIComponent(`/courses/${course.id}`)}`;
  const targetHref = href || defaultTarget;

  return (
    <Link
      href={targetHref}
      className="group bg-white rounded-2xl border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col h-full"
    >
      {/* Thumbnail Header */}
      <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
        {course.thumbnailUrl && !imageError ? (
          <Image
            src={course.thumbnailUrl}
            alt={course.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            unoptimized
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 flex flex-col items-center justify-center p-4 text-white text-center">
            <BookOpen className="w-10 h-10 mb-2 opacity-90" />
            <span className="text-sm font-bold line-clamp-1 opacity-90">{course.title}</span>
          </div>
        )}

        {/* Wishlist Button Overlay */}
        <div className="absolute top-3 right-3 z-20">
          <WishlistButton courseId={course.id} size="sm" />
        </div>

        {/* Free Preview Badge */}
        {course.isFreePreview && (
          <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-xs font-bold bg-purple-600/95 text-white backdrop-blur-xs shadow-xs flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> Free Preview
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          {/* Category & Rating Row */}
          <div className="flex items-center justify-between text-sm">
            {course.category ? (
              <span className="px-2.5 py-1 font-semibold text-xs bg-blue-50 text-blue-700 rounded-lg border border-blue-100">
                {course.category.name}
              </span>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-1 font-bold text-slate-800 text-sm">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{course.averageRating > 0 ? course.averageRating.toFixed(1) : "New"}</span>
              {course.totalStudents > 0 && (
                <span className="text-slate-500 font-normal text-xs">({course.totalStudents})</span>
              )}
            </div>
          </div>

          {/* Title - 18px Semibold */}
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
            {course.title}
          </h3>

          {/* Creator Profile snippet */}
          {course.creator && (
            <div className="flex items-center gap-2.5 pt-1">
              <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden relative shrink-0 border border-slate-300">
                {course.creator.profileImage ? (
                  <Image
                    src={course.creator.profileImage}
                    alt={course.creator.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                    {course.creator.name.charAt(0)}
                  </div>
                )}
              </div>
              <span className="text-sm text-slate-600 font-medium truncate">
                {course.creator.name}
              </span>
            </div>
          )}
        </div>

        {/* Footer Meta Details */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-sm">
          <div className="flex items-center gap-3 text-slate-500 text-xs font-medium">
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-slate-400" />
              {course.totalLessons} lessons
            </span>
            {course.duration && (
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-slate-400" />
                {course.duration}
              </span>
            )}
          </div>

          {/* Pricing */}
          <div className="text-right">
            {isFree ? (
              <span className="text-sm font-extrabold text-emerald-600 uppercase tracking-wider">
                Free
              </span>
            ) : (
              <div className="flex items-center gap-1.5">
                {hasDiscount && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatPrice(course.price)}
                  </span>
                )}
                <span className="text-base font-bold text-slate-900">
                  {formatPrice(currentPrice)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
