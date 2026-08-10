"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  TrendingUp,
  Clock,
  UserCheck,
  Search,
  ArrowRight,
  Loader2,
  BookOpen,
  Play,
  CheckCircle2,
} from "lucide-react";
import { Course } from "@/types/course";
import { CreatorProfile } from "@/types/creator";
import { creatorClientService } from "@/services/creator";
import { courseClientService } from "@/services/course";
import { studentDashboardClientService } from "@/services/student-dashboard";
import { StudentDashboardData } from "@/types/student-dashboard";
import { CourseCard } from "@/components/discovery/CourseCard";
import { CreatorCard } from "@/components/discovery/CreatorCard";
import { useAuth } from "@/hooks/useAuth";

export default function StudentDashboardPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [dashboardData, setDashboardData] = useState<StudentDashboardData | null>(null);
  const [trendingCourses, setTrendingCourses] = useState<Course[]>([]);
  const [newCourses, setNewCourses] = useState<Course[]>([]);
  const [featuredCreators, setFeaturedCreators] = useState<CreatorProfile[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      studentDashboardClientService.getDashboardData().catch(() => null),
      courseClientService.getPublishedCourses({ sort: "popular", limit: 8 }),
      courseClientService.getPublishedCourses({ sort: "newest", limit: 8 }),
      creatorClientService.getCreators(4),
    ])
      .then(([dashRes, trendingRes, newRes, creatorRes]) => {
        if (dashRes?.data) setDashboardData(dashRes.data);
        if (trendingRes.data?.courses) setTrendingCourses(trendingRes.data.courses);
        if (newRes.data?.courses) setNewCourses(newRes.data.courses);
        if (creatorRes.data?.creators) setFeaturedCreators(creatorRes.data.creators);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/dashboard/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const continueCourse = dashboardData?.continueLearning;
  const myCourses = dashboardData?.myLearningSummary || [];

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-16">
      {/* ── 1 & 2. Welcome Header & Search Bar ── */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-8 md:p-12 shadow-xl shadow-blue-500/15 border border-blue-500/30">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-sm font-semibold border border-white/20">
            <Sparkles className="w-4 h-4 text-blue-200" />
            <span>Welcome back, {user?.name || "Learner"}!</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Explore Expert-Led Courses & Master New Skills
          </h1>

          <p className="text-blue-100 text-base max-w-xl leading-relaxed">
            Browse our curated marketplace of published courses across technology, design, business, and creative disciplines.
          </p>

          {/* Quick Search */}
          <form onSubmit={handleSearchSubmit} className="pt-2 flex max-w-lg">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="What do you want to learn today?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-base bg-white text-slate-900 rounded-l-2xl placeholder:text-slate-400 focus:outline-none shadow-md"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-slate-900 hover:bg-slate-950 text-white font-bold text-base rounded-r-2xl transition-colors shadow-md flex items-center gap-1.5"
            >
              Search <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {isLoading ? (
        <div className="py-24 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
          <p className="text-sm font-semibold text-slate-600">Loading student dashboard...</p>
        </div>
      ) : (
        <>
          {/* ── 3. Continue Watching ───────────────────────────────────── */}
          {continueCourse && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Play className="w-6 h-6 text-blue-600 fill-blue-600" /> Continue Watching
              </h2>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-center gap-5 min-w-0">
                  <div className="relative w-28 h-18 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    {continueCourse.thumbnailUrl ? (
                      <img
                        src={continueCourse.thumbnailUrl}
                        alt={continueCourse.courseTitle}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                        <BookOpen className="w-7 h-7" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-50 text-blue-700 rounded-md border border-blue-100">
                      {continueCourse.categoryName}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 truncate max-w-xs sm:max-w-md">
                      {continueCourse.courseTitle}
                    </h3>
                    {continueCourse.nextLesson && (
                      <p className="text-sm text-slate-600 font-medium truncate">
                        Next: <span className="text-slate-900 font-semibold">Lesson {continueCourse.nextLesson.order} - {continueCourse.nextLesson.title}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-3 w-full sm:w-auto shrink-0">
                  <div className="w-full sm:w-48 space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>Progress</span>
                      <span className="text-blue-600 font-bold">{continueCourse.progressPercentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                      <div
                        style={{ width: `${continueCourse.progressPercentage}%` }}
                        className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      />
                    </div>
                  </div>

                  <Link
                    href={`/dashboard/courses/${continueCourse.courseId}/learn${continueCourse.nextLesson ? `?lessonId=${continueCourse.nextLesson.id}` : ""}`}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 font-bold text-sm rounded-xl shadow-xs transition-colors ${
                      continueCourse.progressPercentage === 100
                        ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200"
                        : "bg-blue-600 hover:bg-blue-700 text-white"
                    }`}
                  >
                    {continueCourse.progressPercentage === 100 ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Revisit Course</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-white" />
                        <span>Resume Learning</span>
                      </>
                    )}
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* ── 4. My Courses ─────────────────────────────────────────── */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-indigo-600" /> My Courses
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Courses you are enrolled in
                </p>
              </div>
              <Link
                href="/dashboard/my-learning"
                className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {myCourses.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
                <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
                <h4 className="text-base font-bold text-slate-800">No Enrolled Courses Yet</h4>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  Browse our course catalog below and enroll to start your learning journey.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myCourses.map((course) => {
                  const courseLearnHref = `/dashboard/courses/${course.id}/learn${course.lastLessonId ? `?lessonId=${course.lastLessonId}` : ""}`;
                  const isCompleted = course.progressPercentage === 100;

                  return (
                    <div
                      key={course.id}
                      className="group bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:border-blue-300 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        {/* Thumbnail Container */}
                        <div className="relative w-full h-40 bg-slate-100 overflow-hidden">
                          {course.thumbnailUrl ? (
                            <img
                              src={course.thumbnailUrl}
                              alt={course.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-bold">
                              <BookOpen className="w-10 h-10 opacity-80" />
                            </div>
                          )}
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 text-xs font-bold bg-white/90 backdrop-blur-md text-slate-800 rounded-lg shadow-2xs border border-white/50">
                              {course.categoryName}
                            </span>
                          </div>
                        </div>

                        {/* Course Info */}
                        <div className="px-5 space-y-1.5">
                          <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                            <Link href={courseLearnHref}>
                              {course.title}
                            </Link>
                          </h3>

                          {(course as any).creatorName && (
                            <p className="text-xs text-slate-500 font-medium">
                              By{" "}
                              {(course as any).creatorId ? (
                                <Link
                                  href={`/student/creators/${(course as any).creatorId}`}
                                  className="text-slate-700 font-semibold hover:text-blue-600 transition-colors"
                                >
                                  {(course as any).creatorName}
                                </Link>
                              ) : (
                                <span className="text-slate-700 font-semibold">{(course as any).creatorName}</span>
                              )}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Progress & Action Button */}
                      <div className="p-5 space-y-3 pt-2">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-500">Progress</span>
                            <span className="text-blue-600 font-bold">{course.progressPercentage}%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                            <div
                              style={{ width: `${course.progressPercentage}%` }}
                              className="h-full bg-blue-600 rounded-full transition-all duration-300"
                            />
                          </div>
                        </div>

                        <Link
                          href={courseLearnHref}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-2xs ${
                            isCompleted
                              ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200"
                              : "bg-blue-600 hover:bg-blue-700 text-white"
                          }`}
                        >
                          {isCompleted ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              <span>Revisit Course</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 fill-white" />
                              <span>Continue Learning</span>
                            </>
                          )}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── 5. Trending Courses ───────────────────────────────────── */}
          {trendingCourses.length > 0 && (
            <div className="space-y-6 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-blue-600" /> Trending Courses
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Highest rated and top performing courses this week
                  </p>
                </div>
                <Link
                  href="/dashboard/courses?sort=popular"
                  className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trendingCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    href={`/dashboard/courses/${course.id}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── 6. New Courses ────────────────────────────────────────── */}
          {newCourses.length > 0 && (
            <div className="space-y-6 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Clock className="w-6 h-6 text-emerald-600" /> New Courses
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Fresh content published by creators recently
                  </p>
                </div>
                <Link
                  href="/dashboard/courses?sort=newest"
                  className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {newCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    href={`/dashboard/courses/${course.id}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── 7. Popular Creators ───────────────────────────────────── */}
          {featuredCreators.length > 0 && (
            <div className="space-y-6 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <UserCheck className="w-6 h-6 text-purple-600" /> Popular Creators
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Learn directly from verified educators and industry specialists
                  </p>
                </div>
                <Link
                  href="/student/creators"
                  className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredCreators.map((creator) => (
                  <CreatorCard
                    key={creator.id}
                    creator={creator}
                    href={`/student/creators/${creator.id}`}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
