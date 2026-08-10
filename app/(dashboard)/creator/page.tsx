"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import {
  Sparkles,
  Search,
  ArrowRight,
  BookOpen,
  Globe,
  FileEdit,
  Users,
  DollarSign,
  Star,
  PlusSquare,
  BarChart3,
  Layers,
  Loader2,
  AlertCircle,
  RefreshCw,
  Clock,
  XCircle,
  ShieldAlert,
  Settings,
  Mail,
  Lock,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { creatorDashboardClientService } from "@/services/creator-dashboard";
import { CreatorDashboardData } from "@/types/creator-dashboard";
import { TopCoursesTable } from "@/components/analytics/TopCoursesTable";
import { CreatorRecentEnrollments } from "@/components/creator/CreatorRecentEnrollments";
import { CreatorRecentReviews } from "@/components/creator/CreatorRecentReviews";
import { formatCurrency } from "@/utils/currency";
import { Button } from "@/components/ui/Button";
import { DashboardSkeleton } from "@/components/ui/Skeleton";
import { CreatorVerificationStatus } from "@/types/auth";

export default function CreatorDashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isLockedAttempt = searchParams.get("locked") === "true";
  const { user, refreshUser } = useAuth();

  const [data, setData] = useState<CreatorDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isResubmitting, setIsResubmitting] = useState(false);

  const fetchDashboard = useCallback(async () => {
    if (user?.role === "CREATOR" && user?.verificationStatus !== CreatorVerificationStatus.APPROVED) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const res = await creatorDashboardClientService.getDashboardData();
      if (res.data) {
        setData(res.data);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load creator dashboard";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [user?.role, user?.verificationStatus]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const handleResubmit = async () => {
    setIsResubmitting(true);
    try {
      await axios.post("/api/creator/resubmit");
      await refreshUser();
    } catch (err: unknown) {
      alert("Failed to resubmit application. Please try again.");
    } finally {
      setIsResubmitting(false);
    }
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  // ── Locked Creator Dashboard Views (Pending, Rejected, Suspended) ─────────────────
  if (user?.role === "CREATOR" && user?.verificationStatus !== CreatorVerificationStatus.APPROVED) {
    const status = user?.verificationStatus || CreatorVerificationStatus.PENDING;

    return (
      <div className="max-w-3xl mx-auto py-8 space-y-6">
        {/* Banner Alert for Locked Feature Navigation Attempt */}
        {(isLockedAttempt || status === CreatorVerificationStatus.PENDING) && (
          <div className="bg-amber-50/90 border border-amber-300 rounded-2xl p-4 flex items-start gap-3.5 text-amber-900 shadow-xs">
            <div className="w-9 h-9 rounded-xl bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs leading-relaxed">
              <p className="font-bold text-sm text-slate-900">
                Your creator account is currently under verification.
              </p>
              <p className="text-slate-700">
                Complete the verification process and wait for admin approval to unlock all creator features.
              </p>
            </div>
          </div>
        )}

        {status === CreatorVerificationStatus.REJECTED ? (
          <div className="bg-white rounded-3xl border border-red-200/80 p-8 md:p-10 shadow-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
                <XCircle className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Verification Rejected</h2>
                <p className="text-xs text-red-600 font-semibold mt-0.5">Action Required to Activate Account</p>
              </div>
            </div>

            <div className="bg-red-50/60 border border-red-200 rounded-2xl p-6 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-red-800">Reason:</h4>
              <p className="text-sm text-red-900 font-medium leading-relaxed">
                {user?.rejectionReason || "No specific reason provided by administrator."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status:</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-red-100 text-red-800 border border-red-200">
                  🔴 Verification Rejected
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/creator/settings"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                >
                  <Settings className="w-4 h-4" /> Edit Profile
                </Link>
                <button
                  type="button"
                  onClick={handleResubmit}
                  disabled={isResubmitting}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                >
                  {isResubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                  Resubmit for Verification
                </button>
              </div>
            </div>
          </div>
        ) : status === CreatorVerificationStatus.SUSPENDED ? (
          <div className="bg-white rounded-3xl border border-slate-300 p-8 md:p-10 shadow-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Account Suspended</h2>
                <p className="text-xs text-slate-500 font-semibold mt-0.5">Creator privileges disabled</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3 text-slate-700 text-sm leading-relaxed">
              <p>Your creator account has been suspended by an administrator.</p>
              <p>You currently cannot access creator management features or publish content.</p>
              <p>If you believe this is an error or need assistance, please contact platform support.</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status:</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-slate-200 text-slate-800 border border-slate-300">
                  🔴 Account Suspended
                </span>
              </div>

              <a
                href="mailto:support@innonsh.edu"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-950 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
              >
                <Mail className="w-4 h-4" /> Contact Support
              </a>
            </div>
          </div>
        ) : (
          /* Default PENDING card */
          <div className="bg-white rounded-3xl border border-amber-200/80 p-8 md:p-10 shadow-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                <Clock className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Your Creator Account is Under Review</h2>
                <p className="text-xs text-amber-700 font-semibold mt-0.5">Application Received & Processing</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-6 space-y-3 text-slate-700 text-sm leading-relaxed">
              <p>Thank you for registering as a Creator on <strong>Innonsh Edu</strong>.</p>
              <p>Our team is currently reviewing your application details and profile information.</p>
              <p>Once approved, you will gain access to create, publish, and manage courses on the platform.</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status:</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-200">
                  🟡 Pending Verification
                </span>
              </div>

              <Link
                href="/creator/settings"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
              >
                <Settings className="w-4 h-4" /> Edit Profile & Bio
              </Link>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto py-12 space-y-6">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center space-y-4 max-w-lg mx-auto">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">Dashboard Error</h3>
            <p className="text-sm text-slate-600">{error}</p>
          </div>
          <Button type="button" onClick={fetchDashboard} className="bg-red-600 hover:bg-red-700 text-white font-bold">
            <RefreshCw className="w-4 h-4 mr-2" /> Retry Dashboard
          </Button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { stats, revenueOverview, recentEnrollments, topPerformingCourses, recentReviews } = data;

  const quickActions = [
    {
      title: "Create Course",
      description: "Draft & publish a new curriculum",
      icon: PlusSquare,
      href: "/creator/courses/new",
      color: "text-purple-600 bg-purple-50 hover:border-purple-300",
    },
    {
      title: "Manage Courses",
      description: "View and edit your published courses",
      icon: BookOpen,
      href: "/creator/courses",
      color: "text-blue-600 bg-blue-50 hover:border-blue-300",
    },
    {
      title: "View Analytics",
      description: "In-depth insights, charts & earnings",
      icon: BarChart3,
      href: "/creator/analytics",
      color: "text-emerald-600 bg-emerald-50 hover:border-emerald-300",
    },
    {
      title: "Manage Lessons",
      description: "Organize course content & videos",
      icon: Layers,
      href: "/creator/lessons",
      color: "text-amber-600 bg-amber-50 hover:border-amber-300",
    },
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-16">
      {/* ── Section 1 & 2: Welcome Header & Quick Search ────────── */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white p-8 md:p-12 shadow-xl shadow-purple-500/15 border border-purple-500/30">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold border border-white/20">
            <Sparkles className="w-4 h-4 text-purple-200" />
            <span>Creator Studio Active</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Welcome back, {user?.name || "Creator"}!
          </h1>

          <p className="text-purple-100 text-base max-w-xl leading-relaxed">
            Manage your courses, monitor student growth, and track performance analytics directly from your dedicated space.
          </p>
        </div>
      </div>

      {/* ── Section 3: Creator KPI Cards (6 KPI Cards) ────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* 1. Total Earnings */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Total Earnings</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-slate-900 tracking-tight">{formatCurrency(stats.totalRevenue)}</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              +14.2% ↑
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Gross platform revenue earned</p>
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
              +8.5% growth
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Enrolled active learners</p>
        </div>

        {/* 3. Published Courses */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Published Courses</span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.publishedCourses}</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-full">
              {stats.draftCourses > 0 ? `${stats.draftCourses} drafts` : "100% active"}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Live on student marketplace</p>
        </div>

        {/* 4. Average Rating */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Average Rating</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center font-bold">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.averageRating || 5.0} ★</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
              Top rated
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Across all student reviews</p>
        </div>

        {/* 5. Community Posts */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Community Posts</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center font-bold">
              <BarChart3 className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.totalPosts ?? 0}</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
              Active feed
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Announcements & course updates</p>
        </div>

        {/* 6. Total Reviews */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Total Reviews</span>
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center font-bold">
              <Star className="w-5 h-5 text-rose-500" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-black text-slate-900 tracking-tight">{stats.totalReviews ?? recentReviews.length}</p>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full">
              +3 new this week
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Student feedback & ratings</p>
        </div>
      </div>

      {/* ── Recent Activity Section ─────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 md:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-600" /> Recent Activity Feed
            </h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Real-time log of student enrollments, course reviews, and updates.</p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {recentEnrollments.slice(0, 3).map((e) => (
            <div key={e.id} className="py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold text-xs shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    <span className="text-blue-600">{e.studentName}</span> enrolled in <span className="text-slate-800">{e.courseTitle}</span>
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">{e.studentEmail}</p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-slate-400 shrink-0">
                {new Date(e.enrolledAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </span>
            </div>
          ))}

          {recentReviews.slice(0, 2).map((r) => (
            <div key={r.id} className="py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center font-bold text-xs shrink-0">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    <span className="text-amber-600">{r.studentName}</span> left a {r.rating}★ review on <span className="text-slate-800">{r.courseTitle}</span>
                  </p>
                  <p className="text-[11px] text-slate-500 italic truncate max-w-md font-medium">"{r.comment || "Great course!"}"</p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-slate-400 shrink-0">
                {new Date(r.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </span>
            </div>
          ))}

          {recentEnrollments.length === 0 && recentReviews.length === 0 && (
            <div className="py-6 text-center text-xs text-slate-400 font-semibold">
              No recent activity recorded yet. Activity will appear here as students join your courses.
            </div>
          )}
        </div>
      </div>

      {/* ── Section 4: Course Performance ──────────────────────────── */}
      <TopCoursesTable
        courses={topPerformingCourses.map((c) => ({
          id: c.id,
          title: c.title,
          slug: c.id,
          thumbnailUrl: c.thumbnailUrl,
          price: 0,
          discountPrice: null,
          isPublished: true,
          categoryName: "Course",
          revenue: c.revenue,
          enrollmentsCount: c.enrolledCount,
          reviewsCount: 0,
          averageRating: c.averageRating,
        }))}
      />

      {/* ── Section 5: Recent Student Enrollments ──────────────────── */}
      <CreatorRecentEnrollments enrollments={recentEnrollments} />

      {/* ── Section 7: Recent Reviews ──────────────────────────────── */}
      <CreatorRecentReviews reviews={recentReviews} />

      {/* ── Section 8: Quick Actions (4 Actions) ───────────────────── */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-600" /> Quick Actions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;

            return (
              <Link
                key={idx}
                href={action.href}
                className={`p-5 bg-white rounded-2xl border border-slate-200 hover:shadow-md transition-all group flex items-center gap-4 ${action.color}`}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition-colors flex items-center justify-between">
                    <span>{action.title}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </h4>
                  <p className="text-xs text-slate-500 truncate mt-1 font-medium">{action.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
