"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import {
  Users,
  BookOpen,
  Loader2,
  GraduationCap,
  Award,
  Calendar,
  ChevronRight,
  Search,
  CheckCircle2,
} from "lucide-react";
import { formatPrice } from "@/utils/currency";
import { ApiResponse } from "@/types/api";

interface CourseCardData {
  id: string;
  title: string;
  slug: string;
  thumbnailUrl: string | null;
  price: number;
  discountPrice: number | null;
  isPublished: boolean;
  categoryName: string;
  enrollmentsCount: number;
  completionRate: number;
  lastEnrollmentDate: string | null;
}

interface CreatorAnalyticsData {
  overview: {
    totalCourses: number;
    publishedCourses: number;
    totalStudentsEnrolled: number;
  };
  courseBreakdown: CourseCardData[];
}

/** Formats ISO date string to readable format e.g. "Aug 4, 2026" */
function formatDate(dateString: string | null): string {
  if (!dateString) return "No enrollments yet";
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export default function CreatorStudentsCoursesPage() {
  const [data, setData] = useState<CreatorAnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsLoading(true);
    axios
      .get<ApiResponse<CreatorAnalyticsData>>("/api/creator/analytics")
      .then((res) => {
        if (res.data?.data) {
          setData(res.data.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredCourses = useMemo(() => {
    if (!data?.courseBreakdown) return [];
    if (!searchQuery.trim()) return data.courseBreakdown;
    const q = searchQuery.toLowerCase();
    return data.courseBreakdown.filter(
      (c) => c.title.toLowerCase().includes(q) || c.categoryName.toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  const avgCompletionRate = useMemo(() => {
    if (!data?.courseBreakdown || data.courseBreakdown.length === 0) return 0;
    const total = data.courseBreakdown.reduce((acc, c) => acc + (c.completionRate || 0), 0);
    return Math.round(total / data.courseBreakdown.length);
  }, [data]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* ── 1. Header Card ────────────────────────────────────────────────── */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Student Enrollments by Course
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-100 text-blue-700">
                {data?.overview.totalStudentsEnrolled ?? 0} total enrollees
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a course to view detailed student profiles, progress, and completion status.
            </p>
          </div>
        </div>

        <Link
          href="/creator/courses"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0"
        >
          <BookOpen className="w-4 h-4" />
          <span>Manage Courses</span>
        </Link>
      </div>

      {/* ── 2. Summary Metric Cards ───────────────────────────────────────── */}
      {data && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Enrolled Students
              </p>
              <p className="text-2xl font-extrabold text-slate-900">
                {data.overview.totalStudentsEnrolled}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Creator Courses
              </p>
              <p className="text-2xl font-extrabold text-slate-900">
                {data.courseBreakdown.length}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Avg. Completion Rate
              </p>
              <p className="text-2xl font-extrabold text-emerald-600">
                {avgCompletionRate}%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── 3. Search Bar ─────────────────────────────────────────────────── */}
      {data && data.courseBreakdown.length > 0 && (
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search course by title or category..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>
        </div>
      )}

      {/* ── 4. Courses Grid ────────────────────────────────────────────────── */}
      {isLoading ? (
        <div className="py-24 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
          <p className="text-xs font-semibold text-slate-600">Loading creator courses...</p>
        </div>
      ) : !data || data.courseBreakdown.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No Courses Created Yet</h3>
          <p className="text-xs text-slate-500">
            Create and publish your first course to start receiving student enrollments.
          </p>
          <Link
            href="/creator/courses/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-blue-700 transition-colors"
          >
            Create Course
          </Link>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-2">
          <p className="text-sm font-bold text-slate-800">No matching courses found</p>
          <p className="text-xs text-slate-500">No course title matches "{searchQuery}".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all group"
            >
              {/* Course Card Top: Thumbnail & Header Details */}
              <div className="space-y-4">
                <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                  {course.thumbnailUrl ? (
                    <Image
                      src={course.thumbnailUrl}
                      alt={course.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-tr from-blue-600 to-indigo-700 text-white flex items-center justify-center">
                      <BookOpen className="w-8 h-8" />
                    </div>
                  )}

                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase text-blue-700 shadow-xs border border-white/40">
                    {course.categoryName}
                  </div>

                  <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-extrabold text-white shadow-xs">
                    {course.price === 0 ? "FREE" : formatPrice(course.price)}
                  </div>
                </div>

                <div className="px-5 space-y-2">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                </div>
              </div>

              {/* Course Metrics & CTA Footer */}
              <div className="p-5 pt-4 space-y-4">
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      Enrolled Students
                    </p>
                    <div className="flex items-center gap-1.5 font-extrabold text-slate-900 text-sm">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span>{course.enrollmentsCount}</span>
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      Completion Rate
                    </p>
                    <div className="flex items-center gap-1.5 font-extrabold text-emerald-600 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>{course.completionRate}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Latest:</span>
                  </div>
                  <span className="font-semibold text-slate-700">
                    {formatDate(course.lastEnrollmentDate)}
                  </span>
                </div>

                {/* "View Students" Button */}
                <Link
                  href={`/creator/students/${course.id}`}
                  className="w-full py-2.5 px-4 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-2xs group-hover:bg-blue-600 group-hover:text-white"
                >
                  <span>View Students</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
