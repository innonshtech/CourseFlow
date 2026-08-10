"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import {
  ArrowLeft,
  Users,
  BookOpen,
  Loader2,
  GraduationCap,
  CheckCircle2,
  Clock,
  Search,
  Calendar,
  Activity,
  Award,
} from "lucide-react";
import { formatPrice } from "@/utils/currency";
import { ApiResponse } from "@/types/api";

interface EnrolledStudent {
  id: string;
  userId: string;
  name: string;
  email: string;
  profileImage: string | null;
  enrolledAt: string;
  lastActivity: string;
  progressPercent: number;
  status: "In Progress" | "Completed";
}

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
  completionRate: number;
  lastEnrollmentDate: string | null;
  enrolledStudents: EnrolledStudent[];
}

interface CreatorAnalyticsData {
  overview: {
    totalCourses: number;
    publishedCourses: number;
    totalStudentsEnrolled: number;
  };
  courseBreakdown: CourseBreakdownItem[];
}

/** Formats ISO date string to readable format e.g. "Aug 4, 2026" */
function formatDate(dateString: string | null): string {
  if (!dateString) return "N/A";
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

/** Derives 1-2 uppercase initials from user name */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || "S";
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function CourseStudentsDetailPage() {
  const params = useParams();
  const courseId = params?.courseId as string;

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

  const course = useMemo(() => {
    if (!data?.courseBreakdown || !courseId) return null;
    return data.courseBreakdown.find((c) => c.id === courseId) || null;
  }, [data, courseId]);

  const filteredStudents = useMemo(() => {
    if (!course?.enrolledStudents) return [];
    if (!searchQuery.trim()) return course.enrolledStudents;
    const q = searchQuery.toLowerCase();
    return course.enrolledStudents.filter(
      (s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
    );
  }, [course, searchQuery]);

  const completedCount = useMemo(() => {
    if (!course?.enrolledStudents) return 0;
    return course.enrolledStudents.filter(
      (s) => s.status === "Completed" || s.progressPercent >= 100
    ).length;
  }, [course]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* ── 1. Top Navigation Back Link ───────────────────────────────────── */}
      <div>
        <Link
          href="/creator/students"
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 bg-white hover:bg-blue-50 border border-slate-200 rounded-xl transition-all shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Courses</span>
        </Link>
      </div>

      {isLoading ? (
        <div className="py-24 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
          <p className="text-xs font-semibold text-slate-600">Loading course students roster...</p>
        </div>
      ) : !course ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Course Not Found</h3>
          <p className="text-xs text-slate-500">
            The course you are looking for does not exist or does not belong to your account.
          </p>
          <Link
            href="/creator/students"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-blue-700 transition-colors"
          >
            Return to Courses List
          </Link>
        </div>
      ) : (
        <>
          {/* ── 2. Selected Course Banner Card ───────────────────────────── */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4 min-w-0">
              <div className="relative aspect-video w-28 rounded-xl bg-slate-100 overflow-hidden shrink-0 shadow-2xs border border-slate-200">
                {course.thumbnailUrl ? (
                  <Image
                    src={course.thumbnailUrl}
                    alt={course.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-tr from-blue-600 to-indigo-700 text-white flex items-center justify-center">
                    <BookOpen className="w-6 h-6" />
                  </div>
                )}
              </div>

              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 font-bold text-[10px] uppercase bg-blue-100 text-blue-700 rounded-md">
                    {course.categoryName}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="font-bold text-slate-900">
                    {course.price === 0 ? "FREE" : formatPrice(course.price)}
                  </span>
                </div>

                <h1 className="text-xl font-extrabold text-slate-900 tracking-tight truncate">
                  {course.title}
                </h1>
                <p className="text-xs text-slate-500">
                  Student enrollment roster & course progress tracker
                </p>
              </div>
            </div>

            {/* Course Summary Stat Badges */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-center">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  Enrolled Students
                </p>
                <p className="text-base font-extrabold text-slate-900">
                  {course.enrolledStudents.length}
                </p>
              </div>

              <div className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-center">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  Graduates
                </p>
                <p className="text-base font-extrabold text-emerald-600">{completedCount}</p>
              </div>

              <div className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-center">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  Completion Rate
                </p>
                <p className="text-base font-extrabold text-blue-600">{course.completionRate}%</p>
              </div>
            </div>
          </div>

          {/* ── 3. Search Bar for Student Roster ──────────────────────────── */}
          {course.enrolledStudents.length > 0 && (
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search enrolled student by name or email..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              <span className="text-xs font-semibold text-slate-500 shrink-0">
                Showing {filteredStudents.length} of {course.enrolledStudents.length} students
              </span>
            </div>
          )}

          {/* ── 4. Students List / Grid ───────────────────────────────────── */}
          {course.enrolledStudents.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                No students have enrolled in this course yet.
              </h3>
              <p className="text-xs text-slate-500">
                When students enroll in this course, their profile details, enrollment date, progress, and completion status will appear here.
              </p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-2">
              <p className="text-sm font-bold text-slate-800">No matching students found</p>
              <p className="text-xs text-slate-500">
                No student in this course matches "{searchQuery}".
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
                >
                  {/* Student Header: Profile Photo, Name, Email */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0 overflow-hidden shadow-2xs border-2 border-white">
                        {student.profileImage ? (
                          <Image
                            src={student.profileImage}
                            alt={student.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <span>{getInitials(student.name)}</span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="text-base font-bold text-slate-900 truncate">
                          {student.name}
                        </h4>
                        <p className="text-xs text-slate-500 truncate">{student.email}</p>
                      </div>
                    </div>

                    {/* Progress Bar & Status */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-600">Course Progress</span>
                        <span className="font-extrabold text-slate-900">
                          {student.progressPercent}%
                        </span>
                      </div>

                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 rounded-full ${
                            student.progressPercent >= 100 ? "bg-emerald-500" : "bg-blue-600"
                          }`}
                          style={{ width: `${student.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Dates & Status Footer */}
                  <div className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>Enrolled Date:</span>
                      </div>
                      <span className="font-semibold text-slate-700">
                        {formatDate(student.enrolledAt)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 text-slate-400" />
                        <span>Last Activity:</span>
                      </div>
                      <span className="font-semibold text-slate-700">
                        {formatDate(student.lastActivity)}
                      </span>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <span className="font-semibold text-slate-500">Status</span>
                      {student.status === "Completed" || student.progressPercent >= 100 ? (
                        <span className="px-3 py-0.5 rounded-full text-xs font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Completed</span>
                        </span>
                      ) : (
                        <span className="px-3 py-0.5 rounded-full text-xs font-extrabold bg-blue-50 text-blue-700 border border-blue-100 inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-blue-500" />
                          <span>In Progress</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
