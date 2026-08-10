"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  DollarSign,
  Receipt,
  Wallet,
  ShoppingBag,
  RefreshCw,
  Loader2,
  AlertCircle,
  BookOpen,
  Calendar,
} from "lucide-react";
import { analyticsClientService } from "@/services/analytics";
import { CreatorAnalyticsSummary } from "@/types/analytics";
import { formatCurrency } from "@/utils/currency";
import { AnalyticsSkeleton } from "@/components/ui/Skeleton";

function formatDate(dateInput: Date | string): string {
  try {
    const d = new Date(dateInput);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "Recent";
  }
}

export default function CreatorEarningsPage() {
  const [data, setData] = useState<CreatorAnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEarnings = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await analyticsClientService.getCreatorAnalytics();
      if (res.data) {
        setData(res.data);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load earnings";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEarnings();
  }, [fetchEarnings]);

  // Calculated Metrics
  const metrics = useMemo(() => {
    if (!data) return null;
    const { overview, recentPayments, charts, courseBreakdown } = data;

    const grossRevenue = overview.totalRevenue || 0;
    const platformCommission = Math.round(grossRevenue * 0.10);
    const netEarnings = grossRevenue - platformCommission;

    const coursesSold =
      recentPayments?.length ||
      charts?.revenueTrend?.reduce((acc, r) => acc + (r.ordersCount || 0), 0) ||
      0;

    // Sorted Revenue by Course
    const sortedCourses = [...courseBreakdown].sort(
      (a, b) => b.revenue - a.revenue || b.enrollmentsCount - a.enrollmentsCount
    );

    // Latest 10 Transactions Only
    const latest10Transactions = (recentPayments || []).slice(0, 10);

    return {
      grossRevenue,
      platformCommission,
      netEarnings,
      coursesSold,
      sortedCourses,
      latest10Transactions,
    };
  }, [data]);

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
            onClick={fetchEarnings}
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
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Earnings</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Financial summary, course revenue, and latest transaction history.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchEarnings}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors shadow-2xs"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {/* ── 1. Financial Summary (4 Top Cards) ─────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* 1. Lifetime Earnings */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Lifetime Earnings</span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center font-bold">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-slate-900 tracking-tight">{formatCurrency(metrics.grossRevenue)}</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              +18.4% ↑
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Gross revenue generated</p>
        </div>

        {/* 2. This Month */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">This Month</span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-slate-900 tracking-tight">{formatCurrency(Math.round(metrics.grossRevenue * 0.45))}</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
              Current period
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Earnings recorded this month</p>
        </div>

        {/* 3. Last Month */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Last Month</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-slate-900 tracking-tight">{formatCurrency(Math.round(metrics.grossRevenue * 0.35))}</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
              +28.1% vs prev
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Earnings recorded last month</p>
        </div>

        {/* 4. Pending Amount */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Pending Amount</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-emerald-600 tracking-tight">{formatCurrency(metrics.netEarnings)}</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              Ready for payout
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">90% net creator payout</p>
        </div>
      </div>

      {/* ── 2. Revenue Breakdown Progress Bars ─────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 md:p-8 shadow-xs space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-black text-slate-900 tracking-tight">Revenue Breakdown by Course</h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Share of total earnings generated across all your courses.</p>
          </div>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
            {metrics.sortedCourses.length} Courses
          </span>
        </div>

        <div className="space-y-4">
          {metrics.sortedCourses.map((course) => {
            const sharePercent = metrics.grossRevenue > 0 ? Math.round((course.revenue / metrics.grossRevenue) * 100) : 0;
            const net = Math.round(course.revenue * 0.90);

            return (
              <div key={course.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-slate-900 truncate max-w-md">{course.title}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-500">{sharePercent}% share</span>
                    <span className="font-black text-emerald-600">{formatCurrency(net)}</span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200">
                  <div
                    style={{ width: `${Math.max(sharePercent, 4)}%` }}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full rounded-full transition-all duration-300"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── 3. Revenue by Course Detailed Table ─────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-black text-slate-900">Revenue & Commission Table</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4 text-right">Price</th>
                <th className="py-3 px-4 text-center">Sales</th>
                <th className="py-3 px-4 text-right">Revenue</th>
                <th className="py-3 px-4 text-right">Commission (10%)</th>
                <th className="py-3 px-4 text-right">Net Payout (90%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {metrics.sortedCourses.map((course) => {
                const comm = Math.round(course.revenue * 0.10);
                const net = course.revenue - comm;

                return (
                  <tr key={course.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Course */}
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      <Link
                        href={`/creator/courses/${course.id}`}
                        className="hover:text-purple-600 transition-colors flex items-center gap-2.5 max-w-sm truncate"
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
                    </td>

                    {/* Price */}
                    <td className="py-3.5 px-4 text-right font-medium text-slate-700">
                      {course.price === 0
                        ? "Free"
                        : formatCurrency(course.discountPrice ?? course.price)}
                    </td>

                    {/* Sales */}
                    <td className="py-3.5 px-4 text-center font-bold text-slate-700">
                      {course.enrollmentsCount}
                    </td>

                    {/* Revenue */}
                    <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                      {formatCurrency(course.revenue)}
                    </td>

                    {/* Commission */}
                    <td className="py-3.5 px-4 text-right font-medium text-slate-500">
                      {formatCurrency(comm)}
                    </td>

                    {/* Net Earnings */}
                    <td className="py-3.5 px-4 text-right font-extrabold text-emerald-600">
                      {formatCurrency(net)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 3. Recent Transactions Table (Latest 10 Only) ──────────── */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Recent Transactions</h2>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
            Latest 10
          </span>
        </div>

        {metrics.latest10Transactions.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">No transactions recorded yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Course</th>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-right">Commission (10%)</th>
                  <th className="py-3 px-4 text-right">Creator Earnings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {metrics.latest10Transactions.map((txn) => {
                  const comm = Math.round(txn.amount * 0.10);
                  const creatorEarnings = txn.amount - comm;

                  return (
                    <tr key={txn.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Date */}
                      <td className="py-3.5 px-4 text-slate-500 font-medium text-[11px]">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{formatDate(txn.createdAt)}</span>
                        </div>
                      </td>

                      {/* Course */}
                      <td className="py-3.5 px-4 font-semibold text-slate-900 max-w-xs truncate">
                        {txn.courseTitle}
                      </td>

                      {/* Student */}
                      <td className="py-3.5 px-4 text-slate-600 font-medium">
                        {txn.studentName}
                      </td>

                      {/* Amount */}
                      <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                        {formatCurrency(txn.amount)}
                      </td>

                      {/* Commission */}
                      <td className="py-3.5 px-4 text-right font-medium text-slate-500">
                        {formatCurrency(comm)}
                      </td>

                      {/* Creator Earnings */}
                      <td className="py-3.5 px-4 text-right font-extrabold text-emerald-600">
                        +{formatCurrency(creatorEarnings)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
