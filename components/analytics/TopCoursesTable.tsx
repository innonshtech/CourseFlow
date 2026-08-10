"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Star, Users, CheckCircle2 } from "lucide-react";
import { formatCurrency } from "@/utils/currency";

interface CourseBreakdownItem {
  id: string;
  title: string;
  slug: string;
  thumbnailUrl: string | null;
  price: number;
  discountPrice: number | null;
  isPublished: boolean;
  categoryName: string;
  revenue: number;
  enrollmentsCount: number;
  reviewsCount: number;
  averageRating: number;
  completionRate?: number;
}

interface TopCoursesTableProps {
  courses: CourseBreakdownItem[];
}

export function TopCoursesTable({ courses }: TopCoursesTableProps) {
  if (courses.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-900/10 p-6 text-center space-y-2">
        <BookOpen className="w-8 h-8 text-slate-300 mx-auto" />
        <h4 className="text-xs font-bold text-slate-700">No course performance data available</h4>
        <p className="text-[11px] text-slate-400">
          Create and publish courses to view course-wise performance breakdown.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-900/10 shadow-2xs overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Course Performance</h3>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Revenue, enrollments, ratings, and completion rates by course
          </p>
        </div>
        <span className="text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
          {courses.length} Courses
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-4">Course</th>
              <th className="py-3 px-4 text-right">Revenue (₹)</th>
              <th className="py-3 px-4 text-center">Enrollments</th>
              <th className="py-3 px-4 text-center">Rating</th>
              <th className="py-3 px-4 text-center">Completion Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {courses.map((course) => {
              const compRate = course.completionRate ?? 0;

              return (
                <tr key={course.id} className="hover:bg-slate-50/60 transition-colors">
                  {/* Thumbnail & Title */}
                  <td className="py-3 px-4 font-semibold text-slate-900">
                    <Link
                      href={`/creator/courses/${course.id}`}
                      className="hover:text-blue-600 transition-colors flex items-center gap-3 max-w-sm truncate"
                    >
                      <div className="relative w-10 h-7 rounded bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                        {course.thumbnailUrl ? (
                          <Image
                            src={course.thumbnailUrl}
                            alt={course.title}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full bg-blue-600 text-white flex items-center justify-center">
                            <BookOpen className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>
                      <span className="truncate text-xs font-bold text-slate-900">
                        {course.title}
                      </span>
                    </Link>
                  </td>

                  {/* Revenue */}
                  <td className="py-3 px-4 text-right font-extrabold text-slate-900 text-xs">
                    {formatCurrency(course.revenue)}
                  </td>

                  {/* Enrollments */}
                  <td className="py-3 px-4 text-center font-bold text-slate-700">
                    <div className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-blue-500" />
                      <span>{course.enrollmentsCount}</span>
                    </div>
                  </td>

                  {/* Rating */}
                  <td className="py-3 px-4 text-center">
                    <div className="inline-flex items-center gap-1 font-bold text-slate-800 text-xs">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{course.averageRating.toFixed(1)}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({course.reviewsCount})
                      </span>
                    </div>
                  </td>

                  {/* Completion Rate */}
                  <td className="py-3 px-4 text-center">
                    <div className="inline-flex items-center gap-1 font-bold text-emerald-600 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{compRate}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
