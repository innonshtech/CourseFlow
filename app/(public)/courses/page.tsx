"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen, Search, Loader2 } from "lucide-react";
import { Course, CourseLevel } from "@/types/course";
import { Category } from "@/types/category";
import { courseClientService } from "@/services/course";
import { categoryClientService } from "@/services/category";
import { CourseCard } from "@/components/discovery/CourseCard";

function PublicCoursesContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialCategory = searchParams.get("categoryId") || searchParams.get("category") || "all";
  const initialLevel = searchParams.get("level") || "all";
  const initialSort = searchParams.get("sort") || "newest";

  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState(initialLevel);
  const [sort, setSort] = useState<any>(initialSort);
  const [isLoading, setIsLoading] = useState(true);

  // Sync URL search params when they change
  useEffect(() => {
    const catQuery = searchParams.get("categoryId") || searchParams.get("category") || "all";
    const searchQuery = searchParams.get("search") || "";
    const levelQuery = searchParams.get("level") || "all";
    const sortQuery = searchParams.get("sort") || "newest";

    setSelectedCategory(catQuery);
    setSearch(searchQuery);
    setSelectedLevel(levelQuery);
    setSort(sortQuery);
  }, [searchParams]);

  const fetchCourses = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await courseClientService.getPublishedCourses({
        search,
        categoryId: selectedCategory !== "all" ? selectedCategory : undefined,
        level: selectedLevel !== "all" ? (selectedLevel as CourseLevel) : undefined,
        sort,
        limit: 24,
      });

      if (res.data?.courses) {
        setCourses(res.data.courses);
      }
    } catch (err) {
      console.error("Failed to load public courses", err);
    } finally {
      setIsLoading(false);
    }
  }, [search, selectedCategory, selectedLevel, sort]);

  useEffect(() => {
    categoryClientService.getActiveCategories().then((res) => {
      if (res.data) setCategories(res.data);
    });
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCourses();
  };

  const isCategoryFilterActive = selectedCategory !== "all";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Public Marketplace</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Explore Courses & Masterclasses
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
          Browse top rated video courses created by domain experts. Filter by category, difficulty level, or search specific skills.
        </p>

        {/* Filter Controls */}
        <form onSubmit={handleSearchSubmit} className="pt-2 flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search course title or topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none"
            >
              <option value="all">All Levels</option>
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </form>
      </div>

      {/* Courses Grid */}
      {isLoading ? (
        <div className="py-24 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Searching course marketplace...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="py-16 text-center space-y-2 bg-white rounded-2xl border border-slate-200/80 p-8 shadow-2xs">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">
            {isCategoryFilterActive ? "No courses available in this category." : "No Courses Found"}
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {isCategoryFilterActive
              ? "There are no published courses under this category yet. Explore other categories."
              : "Try adjusting your search criteria or removing filters to see more results."}
          </p>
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

export default function PublicCoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto py-24 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Loading marketplace...</p>
        </div>
      }
    >
      <PublicCoursesContent />
    </Suspense>
  );
}
