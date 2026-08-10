"use client";

import React, { useState, useEffect, useCallback, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Folder, Search, ArrowLeft, BookOpen, Loader2, Filter } from "lucide-react";
import { Category } from "@/types/category";
import { Course, CourseLevel } from "@/types/course";
import { categoryClientService } from "@/services/category";
import { courseClientService } from "@/services/course";
import { CourseCard } from "@/components/discovery/CourseCard";
import { useAuth } from "@/hooks/useAuth";

interface CategoryDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function CategoryDetailPage({ params }: CategoryDetailPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [category, setCategory] = useState<Category | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [sort, setSort] = useState<any>("newest");
  const [isCategoryLoading, setIsCategoryLoading] = useState(true);
  const [isCoursesLoading, setIsCoursesLoading] = useState(true);

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(`/categories/${id}`)}`);
    }
  }, [isAuthLoading, isAuthenticated, router, id]);

  // Fetch Category info
  useEffect(() => {
    setIsCategoryLoading(true);
    categoryClientService
      .getCategoryById(id)
      .then((res) => {
        if (res.data?.category) setCategory(res.data.category);
      })
      .catch((err) => {
        console.error("Failed to load category details", err);
      })
      .finally(() => {
        setIsCategoryLoading(false);
      });
  }, [id]);

  // Fetch published courses for this category
  const fetchCourses = useCallback(async () => {
    if (!category) return;
    setIsCoursesLoading(true);
    try {
      const res = await courseClientService.getPublishedCourses({
        categoryId: category.id,
        search,
        level: selectedLevel !== "all" ? (selectedLevel as CourseLevel) : undefined,
        sort,
        limit: 24,
      });
      if (res.data?.courses) {
        setCourses(res.data.courses);
      }
    } catch (err) {
      console.error("Failed to load category courses", err);
    } finally {
      setIsCoursesLoading(false);
    }
  }, [category, search, selectedLevel, sort]);

  useEffect(() => {
    if (category) {
      fetchCourses();
    }
  }, [category, fetchCourses]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCourses();
  };

  if (isCategoryLoading) {
    return (
      <div className="py-24 text-center space-y-3">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
        <p className="text-xs font-semibold text-slate-500">Loading category details...</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-4">
        <Folder className="w-12 h-12 text-slate-300 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Category Not Found</h2>
        <p className="text-xs text-slate-500">The category you requested does not exist or has been deactivated.</p>
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-xs hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Categories
        </Link>
      </div>
    );
  }

  const courseCount = (category as any)._count?.courses ?? courses.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Navigation Breadcrumb */}
      <div>
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Categories</span>
        </Link>
      </div>

      {/* Category Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
            <Folder className="w-5 h-5" />
          </div>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-slate-500" />
            {courseCount} {courseCount === 1 ? "course" : "courses"}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {category.name}
        </h1>
        {category.description && (
          <p className="text-xs sm:text-sm text-slate-500 max-w-3xl leading-relaxed">
            {category.description}
          </p>
        )}

        {/* Filter Controls Bar */}
        <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search courses in ${category.name}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white transition-all"
            />
          </form>

          {/* Level & Sort Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Filter className="w-3.5 h-3.5" />
              <span className="font-semibold">Filters:</span>
            </div>

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:bg-white"
            >
              <option value="all">All Levels</option>
              <option value={CourseLevel.BEGINNER}>Beginner</option>
              <option value={CourseLevel.INTERMEDIATE}>Intermediate</option>
              <option value={CourseLevel.ADVANCED}>Advanced</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:bg-white"
            >
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Courses List */}
      {isCoursesLoading ? (
        <div className="py-20 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Loading courses...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No courses in this category</h3>
          <p className="text-xs text-slate-500">No published courses matched your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
