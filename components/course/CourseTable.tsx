"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Edit2,
  Trash2,
  Eye,
  Copy,
  Globe,
  GlobeLock,
  BookOpen,
  Star,
  Clock,
  BarChart,
  Plus,
} from "lucide-react";
import { Course } from "@/types/course";
import { formatPrice } from "@/utils/currency";
import { cn } from "@/lib/utils";

export interface CourseTableProps {
  courses: Course[];
  isLoading: boolean;
  onPublishToggle: (course: Course) => void;
  onDuplicate: (course: Course) => void;
  onDelete: (course: Course) => void;
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-4 animate-pulse">
      <div className="h-40 bg-slate-100 rounded-xl" />
      <div className="space-y-2">
        <div className="h-4 w-3/4 bg-slate-100 rounded-md" />
        <div className="h-3 w-1/2 bg-slate-100 rounded-md" />
      </div>
      <div className="h-8 bg-slate-100 rounded-xl" />
    </div>
  );
}

function CourseCardItem({
  course,
  onPublishToggle,
  onDuplicate,
  onDelete,
}: {
  course: Course;
  onPublishToggle: (course: Course) => void;
  onDuplicate: (course: Course) => void;
  onDelete: (course: Course) => void;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group",
        !course.isPublished && "bg-slate-50/50"
      )}
    >
      {/* Thumbnail & Badges Header */}
      <div className="relative h-44 w-full bg-slate-100 overflow-hidden shrink-0">
        {course.thumbnailUrl && !imageError ? (
          <Image
            src={course.thumbnailUrl}
            alt={course.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg p-4 text-center">
            {course.title}
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {course.isPublished ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500 text-white shadow-xs">
              <Globe className="w-3 h-3" />
              Published
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-white shadow-xs">
              <GlobeLock className="w-3 h-3" />
              Draft
            </span>
          )}
        </div>

        {/* Category Tag */}
        {course.category && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur-md text-slate-800 shadow-xs border border-white/40">
              {course.category.name}
            </span>
          </div>
        )}

        {/* Level Tag */}
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-slate-900/80 backdrop-blur-md text-white">
            <BarChart className="w-2.5 h-2.5" />
            {course.level.toLowerCase()}
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <Link
            href={`/creator/courses/${course.id}`}
            className="font-bold text-slate-900 hover:text-blue-600 line-clamp-1 transition-colors text-base"
          >
            {course.title}
          </Link>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        </div>

        {/* Info Grid (Price, Duration, Rating) */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 text-sm">
              {formatPrice(
                course.discountPrice !== null && course.discountPrice !== undefined
                  ? course.discountPrice
                  : course.price
              )}
            </span>
            {course.discountPrice !== null && course.discountPrice !== undefined && (
              <span className="text-slate-400 line-through text-xs">
                {formatPrice(course.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-slate-500 font-medium">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              {course.averageRating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Action Toolbar Footer */}
      <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-1">
        <div className="flex items-center gap-1">
          {/* Add Lesson */}
          <Link
            href={`/creator/courses/${course.id}/lessons/new`}
            className="h-8 px-2 rounded-lg flex items-center gap-1 text-xs font-semibold text-purple-600 hover:bg-purple-50 transition-colors"
            title="Add Lesson"
          >
            <Plus className="w-3.5 h-3.5" />
            Lesson
          </Link>

          {/* View */}
          <Link
            href={`/creator/courses/${course.id}`}
            className="h-8 px-2 rounded-lg flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-white transition-colors border border-transparent hover:border-slate-200"
            title="View Details"
          >
            <Eye className="w-3.5 h-3.5" />
            View
          </Link>

          {/* Edit */}
          <Link
            href={`/creator/courses/${course.id}/edit`}
            className="h-8 px-2 rounded-lg flex items-center gap-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 transition-colors"
            title="Edit Course"
          >
            <Edit2 className="w-3.5 h-3.5" />
            Edit
          </Link>
        </div>

        <div className="flex items-center gap-1">
          {/* Toggle Publish */}
          <button
            type="button"
            onClick={() => onPublishToggle(course)}
            title={course.isPublished ? "Unpublish Course" : "Publish Course"}
            className={cn(
              "h-8 px-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors",
              course.isPublished
                ? "text-amber-600 hover:bg-amber-50"
                : "text-emerald-600 hover:bg-emerald-50"
            )}
          >
            {course.isPublished ? (
              <>
                <GlobeLock className="w-3.5 h-3.5" />
                Draft
              </>
            ) : (
              <>
                <Globe className="w-3.5 h-3.5" />
                Publish
              </>
            )}
          </button>

          {/* Duplicate */}
          <button
            type="button"
            onClick={() => onDuplicate(course)}
            title="Duplicate Course"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-white transition-colors border border-transparent hover:border-slate-200"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={() => onDelete(course)}
            title="Delete Course"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function CourseTable({
  courses,
  isLoading,
  onPublishToggle,
  onDuplicate,
  onDelete,
}: CourseTableProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
        <div className="max-w-md mx-auto space-y-3">
          <div className="h-14 w-14 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">You haven't created any courses yet.</h3>
            <p className="text-xs text-slate-500 mt-1">
              Create your first course or adjust your search filters to find courses.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/creator/courses/new"
              className="inline-flex items-center gap-2 h-9 px-4 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Create Course
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {courses.map((course) => (
        <CourseCardItem
          key={course.id}
          course={course}
          onPublishToggle={onPublishToggle}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
