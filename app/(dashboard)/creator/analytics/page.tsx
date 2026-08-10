"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Wallet,
  Users,
  ShoppingBag,
  Star,
  RefreshCw,
  Loader2,
  AlertCircle,
  BookOpen,
  Trophy,
  Award,
  MessageSquare,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { analyticsClientService } from "@/services/analytics";
import { CreatorAnalyticsSummary } from "@/types/analytics";
import { formatCurrency } from "@/utils/currency";
import { RevenueTrendChart } from "@/components/analytics/RevenueTrendChart";
import { EnrollmentsTrendChart } from "@/components/analytics/EnrollmentsTrendChart";
import { AnalyticsSkeleton } from "@/components/ui/Skeleton";

export default function CreatorAnalyticsPage() {
  const [data, setData] = useState<CreatorAnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await analyticsClientService.getCreatorAnalytics();
      if (res.data) {
        setData(res.data);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load analytics";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  // Calculations
  const metrics = useMemo(() => {
    if (!data) return null;
    const { overview, recentPayments, charts, courseBreakdown } = data;

    const grossRevenue = overview.totalRevenue || 0;
    const netEarnings = Math.round(grossRevenue * 0.90);
    const coursesSold =
      recentPayments?.length ||
      charts?.revenueTrend?.reduce((acc, r) => acc + (r.ordersCount || 0), 0) ||
      0;

    const totalStudents = overview.totalStudentsEnrolled || 0;
    const averageRating = overview.averageRating || 0;

    // Course performance sorting (by earnings/revenue)
    const sortedCourses = [...courseBreakdown].sort(
      (a, b) => b.revenue - a.revenue || b.enrollmentsCount - a.enrollmentsCount
    );

    // Identify Best Performer & Needs Attention
    const bestPerformerId = sortedCourses.length > 0 && sortedCourses[0].revenue > 0 ? sortedCourses[0].id : null;
    
    // Needs Attention: lowest completion rate among published courses with enrollments
    const withEnrollments = [...courseBreakdown].filter((c) => c.enrollmentsCount > 0);
    const lowestCompletion = [...withEnrollments].sort((a, b) => (a.completionRate ?? 0) - (b.completionRate ?? 0));
    const needsAttentionId = lowestCompletion.length > 0 && lowestCompletion[0].id !== bestPerformerId ? lowestCompletion[0].id : null;

    // Quick Insights
    const sortedByRating = [...courseBreakdown].sort((a, b) => b.averageRating - a.averageRating);
    const bestSelling = sortedCourses[0] || null;
    const highestRated = sortedByRating[0] || null;

    const rates = courseBreakdown.map((c) => c.completionRate ?? 0);
    const overallCompletionRate =
      rates.length > 0 ? Math.round(rates.reduce((acc, r) => acc + r, 0) / rates.length) : 0;

    return {
      netEarnings,
      totalStudents,
      coursesSold,
      averageRating,
      sortedCourses,
      bestPerformerId,
      needsAttentionId,
      bestSelling,
      highestRated,
      totalReviews: overview.totalReviews || 0,
      overallCompletionRate,
    };
  }, [data]);

  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">("monthly");

  // Filter revenue trend based on timeframe toggle
  const revenueTrendData = useMemo(() => {
    if (!data?.charts?.revenueTrend) return [];
    if (timeframe === "daily") {
      return data.charts.revenueTrend.slice(-7).map((item, idx) => ({
        ...item,
        label: `Day ${idx + 1}`,
      }));
    }
    if (timeframe === "weekly") {
      return data.charts.revenueTrend.slice(-4).map((item, idx) => ({
        ...item,
        label: `Week ${idx + 1}`,
      }));
    }
    return data.charts.revenueTrend;
  }, [data, timeframe]);

  if (isLoading) {
    return <AnalyticsSkeleton />;
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto py-12">
        <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-3 max-w-sm mx-auto shadow-2xs">
          <AlertCircle className="w-7 h-7 text-rose-600 mx-auto" />
          <p className="text-xs text-slate-600 font-medium">{error}</p>
          <button
            type="button"
            onClick={fetchAnalytics}
            className="px-3.5 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data || !metrics) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16 font-sans text-slate-900">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Creator Analytics</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time revenue trends, student growth rate, and course performance metrics.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchAnalytics}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors shadow-2xs"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh Data
        </button>
      </div>

      {/* ── KPI Overview Cards ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Earnings */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Earnings</span>
            <Wallet className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {formatCurrency(metrics.netEarnings)}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold">Net creator payout (90%)</p>
        </div>

        {/* Total Students */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Students</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {metrics.totalStudents}
          </p>
          <p className="text-[11px] text-blue-600 font-semibold">Active enrolled learners</p>
        </div>

        {/* Courses Sold */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Courses Sold</span>
            <ShoppingBag className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {metrics.coursesSold}
          </p>
          <p className="text-[11px] text-indigo-600 font-semibold">Total completed orders</p>
        </div>

        {/* Average Rating */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Average Rating</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {metrics.averageRating.toFixed(1)} ★
          </p>
          <p className="text-[11px] text-amber-600 font-semibold">Across all student reviews</p>
        </div>
      </div>

      {/* ── SECTION 1 & 2: Revenue Trend & Student Growth ────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section 1: Revenue Trend Chart with Timeframe Toggle */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" /> Section 1: Revenue Trend
            </h2>

            {/* Timeframe Toggle */}
            <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              {(["daily", "weekly", "monthly"] as const).map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 text-[11px] font-bold capitalize rounded-lg transition-all ${
                    timeframe === tf
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <RevenueTrendChart data={revenueTrendData} />
        </div>

        {/* Section 2: Student Growth Chart */}
        <div className="space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600" /> Section 2: Student Growth
          </h2>

          <EnrollmentsTrendChart data={data.charts?.enrollmentsTrend || []} />
        </div>
      </div>

      {/* ── SECTION 3: Top Performing Courses Table ─────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" /> Section 3: Top Performing Courses
          </h2>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
            Ranked by Revenue
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Course</th>
                  <th className="py-3.5 px-4 text-center">Students</th>
                  <th className="py-3.5 px-4 text-right">Revenue (₹)</th>
                  <th className="py-3.5 px-4 text-center">Rating</th>
                  <th className="py-3.5 px-4 text-center">Completion %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {metrics.sortedCourses.map((course) => {
                  const netEarnings = Math.round(course.revenue * 0.90);
                  const isBest = course.id === metrics.bestPerformerId;
                  const needsAttention = course.id === metrics.needsAttentionId;

                  return (
                    <tr key={course.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Course Title & Highlight */}
                      <td className="py-3.5 px-4 font-semibold text-slate-900">
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/creator/courses/${course.id}`}
                            className="hover:text-blue-600 transition-colors flex items-center gap-2.5 max-w-md truncate"
                          >
                            <div className="relative w-8 h-6 rounded bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                              {course.thumbnailUrl ? (
                                <Image
                                  src={course.thumbnailUrl}
                                  alt={course.title}
                                  fill
                                  className="object-cover"
                                  unoptimized
                                />
                              ) : (
                                <div className="w-full h-full bg-slate-200 text-slate-500 flex items-center justify-center">
                                  <BookOpen className="w-3 h-3" />
                                </div>
                              )}
                            </div>
                            <span className="truncate text-xs font-semibold text-slate-900">
                              {course.title}
                            </span>
                          </Link>

                          {isBest && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/80 shrink-0">
                              🏆 Top Course
                            </span>
                          )}

                          {needsAttention && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/80 shrink-0">
                              ⚠ Needs Attention
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Students */}
                      <td className="py-3.5 px-4 text-center font-bold text-slate-700">
                        {course.enrollmentsCount}
                      </td>

                      {/* Revenue */}
                      <td className="py-3.5 px-4 text-right font-black text-slate-900">
                        {formatCurrency(netEarnings)}
                      </td>

                      {/* Rating */}
                      <td className="py-3.5 px-4 text-center font-semibold text-amber-600">
                        {course.averageRating.toFixed(1)} ★
                      </td>

                      {/* Completion % */}
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                            <div
                              style={{ width: `${course.completionRate ?? 0}%` }}
                              className="bg-teal-500 h-full rounded-full"
                            />
                          </div>
                          <span className="font-bold text-slate-700 text-[11px]">{course.completionRate ?? 0}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── SECTION 4: Course Performance Cards ─────────────────────── */}
      <div className="space-y-3">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-purple-600" /> Section 4: Course Performance Grid
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {metrics.sortedCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-4"
            >
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="relative w-10 h-8 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                  {course.thumbnailUrl ? (
                    <Image
                      src={course.thumbnailUrl}
                      alt={course.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                      <BookOpen className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-extrabold text-slate-900 truncate">{course.title}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Published Course</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Students</span>
                  <p className="text-sm font-extrabold text-slate-900 mt-0.5">{course.enrollmentsCount}</p>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Revenue</span>
                  <p className="text-sm font-black text-emerald-600 mt-0.5">{formatCurrency(Math.round(course.revenue * 0.90))}</p>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Rating</span>
                  <p className="text-sm font-extrabold text-amber-600 mt-0.5">{course.averageRating.toFixed(1)} ★</p>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Lessons</span>
                  <p className="text-sm font-extrabold text-slate-900 mt-0.5">{course.lessonsCount ?? 0} modules</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
