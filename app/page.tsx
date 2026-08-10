"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Search,
  ArrowRight,
  TrendingUp,
  Clock,
  Star,
  Folder,
  CheckCircle2,
  Quote,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { Course } from "@/types/course";
import { Category } from "@/types/category";
import { courseClientService } from "@/services/course";
import { categoryClientService } from "@/services/category";
import { PublicNavbar } from "@/components/public/PublicNavbar";
import { PublicFooter } from "@/components/public/PublicFooter";
import { CourseCard } from "@/components/discovery/CourseCard";
import { CategoryCard } from "@/components/discovery/CategoryCard";
import { AboutSection } from "@/components/public/AboutSection";

export default function LandingPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [searchQuery, setSearchQuery] = useState("");
  const [trendingCourses, setTrendingCourses] = useState<Course[]>([]);
  const [newCourses, setNewCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Immediate redirect for authenticated users before rendering landing page content
  useEffect(() => {
    if (!isAuthLoading && isAuthenticated && user) {
      if (user.role === Role.ADMIN) {
        router.replace("/admin/dashboard");
      } else if (user.role === Role.CREATOR) {
        router.replace("/creator/dashboard");
      } else {
        router.replace("/student/dashboard");
      }
    }
  }, [isAuthLoading, isAuthenticated, user, router]);

  // Load public catalog data only if user is unauthenticated guest
  useEffect(() => {
    if (isAuthLoading || isAuthenticated) return;

    setIsLoading(true);
    Promise.all([
      courseClientService.getPublishedCourses({ sort: "popular", limit: 4 }).catch(() => null),
      courseClientService.getPublishedCourses({ sort: "newest", limit: 8 }).catch(() => null),
      categoryClientService.getActiveCategories().catch(() => null),
    ])
      .then(([trendingRes, newRes, catRes]) => {
        if (trendingRes?.data?.courses) setTrendingCourses(trendingRes.data.courses);
        if (newRes?.data?.courses) setNewCourses(newRes.data.courses);
        if (catRes?.data) setCategories(catRes.data.slice(0, 6));
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [isAuthLoading, isAuthenticated]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Full Stack Student",
      avatar: "R",
      comment: "The quality of masterclasses and structured lesson notes on Innonsh Edu transformed my career!",
      rating: 5,
    },
    {
      name: "Priya Patel",
      role: "UI/UX Designer",
      avatar: "P",
      comment: "Hands down the cleanest learning experience. High definition video player and interactive previews.",
      rating: 5,
    },
    {
      name: "Ankit Verma",
      role: "Software Developer",
      avatar: "A",
      comment: "Enrolling in expert-led courses here helped me build 3 portfolio projects in under 3 weeks.",
      rating: 5,
    },
  ];

  // Prevent flash of Landing Page UI while checking auth or executing redirect
  if (isAuthLoading || isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      <PublicNavbar />

      <main className="flex-1">
        {/* ── 1. Hero Section ────────────────────────────────────────── */}
        <section className="relative bg-gradient-to-b from-blue-900 via-indigo-900 to-slate-900 text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold border border-white/20 shadow-sm">
              <Sparkles className="w-4 h-4 text-blue-300" />
              <span>The Next-Gen Knowledge Marketplace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
              Learn From Top Creators & Elevate Your Skills
            </h1>

            <p className="text-blue-100 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Explore thousands of expert-crafted video courses, downloadable notes, and hands-on projects designed for modern professionals.
            </p>

            {/* ── 2. Search Bar ────────────────────────────────────────── */}
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto pt-4 flex">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="What skill or topic do you want to learn today?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-4 text-xs sm:text-sm bg-white text-slate-900 rounded-l-2xl placeholder:text-slate-400 focus:outline-none shadow-xl border-y border-l border-slate-200"
                />
              </div>
              <button
                type="submit"
                className="px-6 sm:px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-r-2xl transition-colors shadow-xl flex items-center gap-2 shrink-0"
              >
                Search <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-blue-200 font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% Verified Instructors
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Lifetime Access
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> HD Video & PDF Notes
              </span>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14 py-12 sm:py-14">
          {isLoading ? (
            <div className="py-20 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
              <p className="text-xs font-semibold text-slate-500">Loading marketplace catalog...</p>
            </div>
          ) : (
            <>
              {/* ── 2. Featured Categories ──────────────────────────────── */}
              {categories.length > 0 && (
                <section className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                        <Folder className="w-6 h-6 text-indigo-600" /> Featured Categories
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">Explore learning tracks grouped by domain</p>
                    </div>
                    <Link
                      href="/categories"
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      View All <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {categories.map((category) => (
                      <CategoryCard key={category.id} category={category} />
                    ))}
                  </div>
                </section>
              )}

              {/* ── 3. Trending Courses ─────────────────────────────────── */}
              {trendingCourses.length > 0 && (
                <section className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                        <TrendingUp className="w-6 h-6 text-blue-600" /> Trending Courses
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">Highest rated and most popular courses</p>
                    </div>
                    <Link
                      href="/courses?sort=popular"
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      View All <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {trendingCourses.map((course) => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>
                </section>
              )}

              {/* ── 4. New Release Courses (8 Courses in 2 Rows × 4 Cols) ─ */}
              {newCourses.length > 0 && (
                <section className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                        <Clock className="w-6 h-6 text-emerald-600" /> New Releases
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">Freshly published masterclasses from top educators</p>
                    </div>
                    <Link
                      href="/courses?sort=newest"
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      View All <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {newCourses.map((course) => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>

        {/* ── 5. Integrated About Us & Loved By Students Sections ───── */}
        {!isLoading && (
          <>
            <AboutSection />

            {/* ── 6. Loved by Students (Closing Testimonials Section) ── */}
            <section className="py-12 sm:py-16 bg-gradient-to-b from-slate-50 to-white border-t border-slate-200/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="text-center space-y-2 max-w-xl mx-auto">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100 shadow-2xs">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>Student Reviews</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    Loved By Students Worldwide
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    Read how Innonsh Edu masterclasses and study notes transform learning journeys.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                  {testimonials.map((t, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-3xl border border-slate-200/80 p-7 shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300 space-y-5 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <Quote className="w-8 h-8 text-blue-500/20 fill-blue-500/20" />
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic font-medium">
                          &ldquo;{t.comment}&rdquo;
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center border border-blue-200 shadow-2xs">
                            {t.avatar}
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">{t.name}</h4>
                            <p className="text-[11px] text-slate-400 font-medium">{t.role}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 text-amber-400">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-3.5 h-3.5 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
