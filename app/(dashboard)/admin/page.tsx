"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Shield,
  Users,
  UserCheck,
  BookOpen,
  DollarSign,
  CreditCard,
  Tag,
  Layers,
  Sparkles,
  Loader2,
  AlertCircle,
  RefreshCw,
  Clock,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { adminDashboardClientService } from "@/services/admin-dashboard";
import { AdminPlatformOverview } from "@/types/admin-dashboard";
import { RevenueTrendChart } from "@/components/analytics/RevenueTrendChart";
import { AdminUsersTable } from "@/components/admin/AdminUsersTable";
import { AdminCoursesTable } from "@/components/admin/AdminCoursesTable";
import { AdminCategoryManager } from "@/components/admin/AdminCategoryManager";
import { AdminPaymentsTable } from "@/components/admin/AdminPaymentsTable";
import { AdminCouponManager } from "@/components/admin/AdminCouponManager";
import { formatCurrency } from "@/utils/currency";
import { Button } from "@/components/ui/Button";

type TabType = "OVERVIEW" | "USERS" | "COURSES" | "CATEGORIES" | "PAYMENTS" | "COUPONS";

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<AdminPlatformOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("OVERVIEW");

  const fetchOverview = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await adminDashboardClientService.getOverview();
      if (res.data) setData(res.data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load admin overview";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  if (isLoading) {
    return (
      <div className="space-y-8 max-w-7xl mx-auto pb-16">
        <div className="h-44 w-full bg-slate-200 rounded-3xl animate-pulse" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-24 bg-white rounded-2xl border border-slate-200 p-4 animate-pulse" />
          ))}
        </div>
        <div className="py-16 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
          <p className="text-sm font-semibold text-slate-500">Loading system administration console...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto py-12 space-y-6">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center space-y-4 max-w-lg mx-auto">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">Admin Authentication / Access Error</h3>
            <p className="text-sm text-slate-600">{error}</p>
          </div>
          <Button type="button" onClick={fetchOverview} className="bg-red-600 hover:bg-red-700 text-white font-bold">
            <RefreshCw className="w-4 h-4 mr-2" /> Retry Admin Console
          </Button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { stats, revenueSummary, userStatistics, topCategories, recentActivity } = data;

  const tabs: Array<{ id: TabType; label: string; icon: any }> = [
    { id: "OVERVIEW", label: "Overview", icon: Sparkles },
    { id: "USERS", label: "Users", icon: Users },
    { id: "COURSES", label: "Courses", icon: BookOpen },
    { id: "CATEGORIES", label: "Categories", icon: Layers },
    { id: "PAYMENTS", label: "Payments", icon: CreditCard },
    { id: "COUPONS", label: "Coupons", icon: Tag },
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-16">
      {/* ── 1. Welcome Header ────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-700 to-slate-900 text-white p-8 md:p-12 shadow-xl shadow-emerald-600/15 border border-emerald-500/30">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold border border-white/20">
            <Shield className="w-4 h-4 text-emerald-300" />
            <span>Platform Administrator Console</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            System Administration
          </h1>

          <p className="text-emerald-100 text-base max-w-xl leading-relaxed">
            Welcome back, {user?.name}. You have full operational control over users, courses, categories, finances, and platform settings.
          </p>
        </div>
      </div>

      {/* ── Tab Navigation ────────────────────────────────────────────── */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1 border-b border-slate-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all shrink-0 ${
                isActive
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: OVERVIEW */}
      {activeTab === "OVERVIEW" && (
        <div className="space-y-10">
          {/* ── 2. Admin Platform KPI Cards (6 Cards) ──────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. Total Revenue */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Total Revenue</span>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center font-bold">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-black text-slate-900 tracking-tight">{formatCurrency(stats.totalRevenue)}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  +16.4% ↑
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Platform gross earnings</p>
            </div>

            {/* 2. Total Students */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Total Students</span>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.totalStudents}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                  +9.2% growth
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Active enrolled learners</p>
            </div>

            {/* 3. Total Creators */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Total Creators</span>
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center font-bold">
                  <UserCheck className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.totalCreators}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-full">
                  Active network
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Verified educators</p>
            </div>

            {/* 4. Total Published Courses */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Published Courses</span>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center font-bold">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.publishedCourses}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                  {stats.totalCourses} total
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Live on course catalog</p>
            </div>

            {/* 5. Total Enrollments */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Total Enrollments</span>
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center font-bold">
                  <BookOpen className="w-5 h-5 text-teal-600" />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.totalEnrollments}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
                  +12% volume
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Cumulative registrations</p>
            </div>

            {/* 6. Average Platform Rating */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Avg Platform Rating</span>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.averageRating ?? 4.8} ★</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
                  Top tier
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Platform score average</p>
            </div>
          </div>

          {/* ── Platform Health Overview Cards ───────────────────────── */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-600" /> Platform Health & Operations
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase">Pending Creators</span>
                <p className="text-lg font-black text-amber-600">{data.platformHealth?.pendingCreatorApprovals ?? 0}</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase">Pending Courses</span>
                <p className="text-lg font-black text-blue-600">{data.platformHealth?.pendingCourseApprovals ?? 0}</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase">Rejected Courses</span>
                <p className="text-lg font-black text-rose-600">{data.platformHealth?.rejectedCourses ?? 0}</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase">Suspended Creators</span>
                <p className="text-lg font-black text-slate-700">{data.platformHealth?.suspendedCreators ?? 0}</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase">Support Tickets</span>
                <p className="text-lg font-black text-emerald-600">{data.platformHealth?.supportTickets ?? 0}</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase">Community Posts</span>
                <p className="text-lg font-black text-indigo-600">{data.platformHealth?.communityPosts ?? 0}</p>
              </div>
            </div>
          </div>

          {/* ── 3. Revenue Summary Chart ──────────────────────────────── */}
          <RevenueTrendChart data={revenueSummary} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* ── 4. User Statistics & Top Categories ─────────────────── */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" /> User Statistics Breakdown
                </h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-semibold text-slate-700">
                    <span>Students</span>
                    <span className="font-bold text-indigo-600">{userStatistics.studentsCount}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      style={{
                        width: `${
                          stats.totalUsers > 0 ? (userStatistics.studentsCount / stats.totalUsers) * 100 : 0
                        }%`,
                      }}
                      className="h-full bg-indigo-600 rounded-full"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-semibold text-slate-700">
                    <span>Creators</span>
                    <span className="font-bold text-purple-600">{userStatistics.creatorsCount}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      style={{
                        width: `${
                          stats.totalUsers > 0 ? (userStatistics.creatorsCount / stats.totalUsers) * 100 : 0
                        }%`,
                      }}
                      className="h-full bg-purple-600 rounded-full"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-semibold text-slate-700">
                    <span>Administrators</span>
                    <span className="font-bold text-emerald-600">{userStatistics.adminsCount}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      style={{
                        width: `${
                          stats.totalUsers > 0 ? (userStatistics.adminsCount / stats.totalUsers) * 100 : 0
                        }%`,
                      }}
                      className="h-full bg-emerald-600 rounded-full"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Top Categories</h4>
                <div className="space-y-2">
                  {topCategories.map((cat) => (
                    <div key={cat.id} className="flex items-center justify-between text-sm p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="font-bold text-slate-900">{cat.name}</span>
                      <span className="text-xs text-slate-600 font-semibold">{cat.coursesCount} Courses • {cat.enrollmentsCount} Enrollments</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── 5. Recent Activity Feed ────────────────────────────── */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-600" /> Recent Platform Activity
                </h3>
              </div>

              <div className="space-y-3">
                {recentActivity.map((act) => (
                  <div key={act.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{act.title}</p>
                      <p className="text-xs text-slate-600 truncate">{act.subtitle}</p>
                    </div>
                    <span className="text-xs text-slate-400 font-medium shrink-0">
                      {new Date(act.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: USERS */}
      {activeTab === "USERS" && <AdminUsersTable />}

      {/* Tab 3: COURSES */}
      {activeTab === "COURSES" && <AdminCoursesTable />}

      {/* Tab 4: CATEGORIES */}
      {activeTab === "CATEGORIES" && <AdminCategoryManager />}

      {/* Tab 5: PAYMENTS */}
      {activeTab === "PAYMENTS" && <AdminPaymentsTable />}

      {/* Tab 6: COUPONS */}
      {activeTab === "COUPONS" && <AdminCouponManager />}
    </div>
  );
}
