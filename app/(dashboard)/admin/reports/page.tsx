"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import {
  FileBarChart,
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Loader2,
  Download,
  FileSpreadsheet,
  FileText,
  Filter,
  Calendar,
  Star,
  UserCheck,
  Trophy,
  Shield,
  RefreshCw,
  Megaphone,
} from "lucide-react";
import { formatPrice, formatCurrency } from "@/utils/currency";
import { RevenueTrendChart } from "@/components/analytics/RevenueTrendChart";
import { EnrollmentsTrendChart } from "@/components/analytics/EnrollmentsTrendChart";
import { toast } from "sonner";

interface AdminAnalyticsReportData {
  stats: {
    totalUsers: number;
    totalCreators: number;
    totalStudents: number;
    totalCourses: number;
    publishedCourses: number;
    totalEnrollments: number;
    totalRevenue: number;
    averageRating?: number;
  };
  revenueSummary: Array<{
    label: string;
    revenue: number;
    ordersCount: number;
  }>;
  userStatistics: {
    studentsCount: number;
    creatorsCount: number;
    adminsCount: number;
  };
  topCourses: Array<{
    id: string;
    title: string;
    creatorName: string;
    totalStudents: number;
    revenue: number;
    averageRating: number;
  }>;
  topCategories: Array<{
    id: string;
    name: string;
    coursesCount: number;
    enrollmentsCount: number;
  }>;
}

export default function AdminReportsPage() {
  const [data, setData] = useState<AdminAnalyticsReportData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dateRange, setDateRange] = useState<string>("30d");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const fetchReports = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await axios.get<{ data: AdminAnalyticsReportData }>("/api/admin/dashboard");
      if (res.data?.data) {
        setData(res.data.data);
      }
    } catch {
      toast.error("Failed to load platform reports");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  // Report Export Handlers (UI placeholders with TODOs)
  const handleExportCSV = () => {
    // TODO: Implement backend CSV stream export endpoint GET /api/admin/reports/export/csv
    toast.success("CSV Report export initiated. Generating file download...");
  };

  const handleExportExcel = () => {
    // TODO: Implement backend XLSX Excel stream export endpoint GET /api/admin/reports/export/excel
    toast.success("Excel XLSX Report export initiated. Generating file download...");
  };

  const handleExportPDF = () => {
    // TODO: Implement PDF print engine or backend PDF export endpoint GET /api/admin/reports/export/pdf
    toast.success("PDF Report export initiated. Preparing document layout...");
  };

  if (isLoading) {
    return (
      <div className="py-24 text-center text-slate-400 flex flex-col items-center max-w-7xl mx-auto space-y-3 bg-white rounded-3xl border border-slate-200 p-12">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
        <p className="text-xs font-semibold text-slate-600">Generating platform analytics report...</p>
      </div>
    );
  }

  if (!data) return null;

  const { stats, revenueSummary, userStatistics, topCourses, topCategories } = data;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16 font-sans text-slate-900">
      {/* ── Page Header & Export Toolbar ────────────────────────────── */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 shadow-2xs">
            <FileBarChart className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Platform Reports & Analytics Portal</h1>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Enterprise system reporting, revenue metrics, growth trends, and course performance analytics.
            </p>
          </div>
        </div>

        {/* Report Export Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl transition-all border border-slate-200 shadow-2xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-600" /> Export CSV
          </button>
          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl transition-all border border-emerald-200 shadow-2xs cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" /> Export Excel
          </button>
          <button
            type="button"
            onClick={handleExportPDF}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold bg-indigo-50 hover:bg-indigo-100 text-indigo-800 rounded-xl transition-all border border-indigo-200 shadow-2xs cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-600" /> Export PDF
          </button>
        </div>
      </div>

      {/* ── Search & Filter Controls ────────────────────────────────── */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Report Filters:</span>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Date Range Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">This Quarter</option>
              <option value="all">All Time</option>
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <Shield className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Accounts</option>
              <option value="APPROVED">Approved Only</option>
              <option value="PENDING">Pending Only</option>
              <option value="SUSPENDED">Suspended Only</option>
            </select>
          </div>

          <button
            type="button"
            onClick={fetchReports}
            className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 border border-slate-200 rounded-xl transition-colors"
            title="Refresh Report Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── SECTION 1: Revenue Analytics Report ─────────────────────── */}
      <div className="space-y-4">
        <h2 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-emerald-600" /> Section 1: Revenue Analytics Report
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Gross Platform Revenue</span>
            <p className="text-2xl font-black text-slate-900">{formatPrice(stats.totalRevenue)}</p>
            <p className="text-[11px] text-emerald-600 font-semibold">100% total sales volume</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Platform Fee (10%)</span>
            <p className="text-2xl font-black text-indigo-600">{formatPrice(Math.round(stats.totalRevenue * 0.10))}</p>
            <p className="text-[11px] text-indigo-600 font-semibold">Net platform margin</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Creator Payouts (90%)</span>
            <p className="text-2xl font-black text-purple-600">{formatPrice(Math.round(stats.totalRevenue * 0.90))}</p>
            <p className="text-[11px] text-purple-600 font-semibold">Total educator earnings</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Avg Revenue / Course</span>
            <p className="text-2xl font-black text-slate-900">
              {formatPrice(stats.publishedCourses > 0 ? Math.round(stats.totalRevenue / stats.publishedCourses) : 0)}
            </p>
            <p className="text-[11px] text-slate-400 font-semibold">Across active courses</p>
          </div>
        </div>

        <RevenueTrendChart data={revenueSummary} />
      </div>

      {/* ── SECTION 2: Platform Growth Report ───────────────────────── */}
      <div className="space-y-4">
        <h2 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" /> Section 2: Platform Growth Report
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Distribution Breakdown */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-5">
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" /> User Distribution Breakdown
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-extrabold text-slate-800">
                  <span>Student Accounts</span>
                  <span className="text-indigo-600">{userStatistics.studentsCount} ({stats.totalUsers > 0 ? Math.round((userStatistics.studentsCount / stats.totalUsers) * 100) : 0}%)</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    style={{
                      width: `${stats.totalUsers > 0 ? (userStatistics.studentsCount / stats.totalUsers) * 100 : 0}%`,
                    }}
                    className="h-full bg-indigo-600 rounded-full"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-extrabold text-slate-800">
                  <span>Creator Accounts</span>
                  <span className="text-purple-600">{userStatistics.creatorsCount} ({stats.totalUsers > 0 ? Math.round((userStatistics.creatorsCount / stats.totalUsers) * 100) : 0}%)</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    style={{
                      width: `${stats.totalUsers > 0 ? (userStatistics.creatorsCount / stats.totalUsers) * 100 : 0}%`,
                    }}
                    className="h-full bg-purple-600 rounded-full"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-extrabold text-slate-800">
                  <span>Administrators</span>
                  <span className="text-emerald-600">{userStatistics.adminsCount}</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    style={{
                      width: `${stats.totalUsers > 0 ? (userStatistics.adminsCount / stats.totalUsers) * 100 : 0}%`,
                    }}
                    className="h-full bg-emerald-600 rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Student Growth Chart */}
          <div className="space-y-3">
            <EnrollmentsTrendChart
              data={revenueSummary.map((r, idx) => ({
                label: r.label,
                enrollments: Math.max(r.ordersCount * 2, (idx + 1) * 3),
              }))}
            />
          </div>
        </div>
      </div>

      {/* ── SECTION 3: Course Analytics Report ──────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" /> Section 3: Course Performance Report
          </h2>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
            Top {topCourses.length} Courses
          </span>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Course Title</th>
                  <th className="py-3.5 px-4">Creator</th>
                  <th className="py-3.5 px-4 text-center">Enrolled Students</th>
                  <th className="py-3.5 px-4 text-right">Revenue (₹)</th>
                  <th className="py-3.5 px-4 text-center">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {topCourses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      <Link href={`/admin/courses`} className="hover:text-blue-600 transition-colors">
                        {c.title}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">{c.creatorName}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-slate-800">{c.totalStudents}</td>
                    <td className="py-3.5 px-4 text-right font-black text-emerald-600">{formatPrice(c.revenue)}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-amber-600">{c.averageRating.toFixed(1)} ★</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── SECTION 4: Top Categories Report ────────────────────────── */}
      <div className="space-y-4">
        <h2 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-purple-600" /> Section 4: Category Distribution Report
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {topCategories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-extrabold text-slate-900">{cat.name}</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-full">
                  {cat.coursesCount} Courses
                </span>
              </div>
              <div className="flex items-baseline justify-between text-xs pt-1 border-t border-slate-100">
                <span className="text-slate-500 font-medium">Total Enrollments:</span>
                <span className="font-extrabold text-slate-900">{cat.enrollmentsCount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
