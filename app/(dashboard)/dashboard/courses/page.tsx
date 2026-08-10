"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Compass, Loader2, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { Course, CourseFilterParams } from "@/types/course";
import { Category } from "@/types/category";
import { courseClientService } from "@/services/course";
import { categoryClientService } from "@/services/category";
import { CourseCard } from "@/components/discovery/CourseCard";
import { CourseFiltersBar } from "@/components/discovery/CourseFiltersBar";
import { Button } from "@/components/ui/Button";
import { CourseCardSkeleton } from "@/components/ui/Skeleton";

function BrowseCoursesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const [filterParams, setFilterParams] = useState<CourseFilterParams>({
    search: searchParams.get("search") || "",
    categoryId: searchParams.get("categoryId") || searchParams.get("category") || "all",
    creatorId: searchParams.get("creatorId") || "all",
    level: (searchParams.get("level") as CourseFilterParams["level"]) || "all",
    language: searchParams.get("language") || "all",
    priceType: (searchParams.get("priceType") as CourseFilterParams["priceType"]) || "all",
    sort: (searchParams.get("sort") as CourseFilterParams["sort"]) || "newest",
    page: parseInt(searchParams.get("page") || "1", 10),
    limit: 12,
  });

  // Sync URL search params into filter state when URL changes
  useEffect(() => {
    const categoryQuery = searchParams.get("categoryId") || searchParams.get("category") || "all";
    const searchQuery = searchParams.get("search") || "";
    const sortQuery = (searchParams.get("sort") as CourseFilterParams["sort"]) || "newest";
    const levelQuery = (searchParams.get("level") as CourseFilterParams["level"]) || "all";
    const priceQuery = (searchParams.get("priceType") as CourseFilterParams["priceType"]) || "all";

    setFilterParams((prev) => {
      if (
        prev.search === searchQuery &&
        prev.categoryId === categoryQuery &&
        prev.sort === sortQuery &&
        prev.level === levelQuery &&
        prev.priceType === priceQuery
      ) {
        return prev;
      }
      return {
        ...prev,
        search: searchQuery,
        categoryId: categoryQuery,
        sort: sortQuery,
        level: levelQuery,
        priceType: priceQuery,
      };
    });
  }, [searchParams]);

  // Load categories dropdown
  useEffect(() => {
    categoryClientService
      .getCategories({ limit: 100 })
      .then((res) => {
        if (res.data?.categories) setCategories(res.data.categories);
      })
      .catch(() => {});
  }, []);

  // Fetch published courses strictly
  const fetchCourses = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await courseClientService.getPublishedCourses(filterParams);
      if (res.data) {
        setCourses(res.data.courses);
        setTotal(res.data.total);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      console.error("Failed to load published courses", err);
    } finally {
      setIsLoading(false);
    }
  }, [filterParams]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleFilterChange = (newParams: Partial<CourseFilterParams>) => {
    setFilterParams((prev) => ({ ...prev, ...newParams }));
  };

  const handleResetFilters = () => {
    setFilterParams({
      search: "",
      categoryId: "all",
      creatorId: "all",
      level: "all",
      language: "all",
      priceType: "all",
      sort: "newest",
      page: 1,
      limit: 12,
    });
    router.push("/dashboard/courses");
  };

  const isCategoryFilterActive = filterParams.categoryId && filterParams.categoryId !== "all";

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-6 h-6 text-blue-600" /> Browse Course Catalog
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Discover {total} published courses taught by expert creators.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <CourseFiltersBar
        categories={categories}
        filterParams={filterParams}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
      />

      {/* Course Cards Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <CourseCardSkeleton key={i} />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="py-16 bg-white rounded-2xl border border-slate-200 p-8 text-center flex flex-col items-center">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-800">
            {isCategoryFilterActive ? "No courses available in this category." : "No matching courses found"}
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mt-1 mb-5">
            {isCategoryFilterActive
              ? "There are no published courses under this category yet. Explore other categories or reset filters."
              : "We couldn't find any published courses matching your search criteria. Try adjusting your search term or clearing filters."}
          </p>
          <Button variant="outline" size="sm" onClick={handleResetFilters}>
            Clear All Filters
          </Button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                href={`/dashboard/courses/${course.id}`}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm text-xs">
              <span className="text-slate-500">
                Page <span className="font-semibold text-slate-800">{filterParams.page}</span> of{" "}
                <span className="font-semibold text-slate-800">{totalPages}</span> ({total} courses)
              </span>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={(filterParams.page || 1) <= 1 || isLoading}
                  onClick={() => handleFilterChange({ page: (filterParams.page || 1) - 1 })}
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={(filterParams.page || 1) >= totalPages || isLoading}
                  onClick={() => handleFilterChange({ page: (filterParams.page || 1) + 1 })}
                >
                  Next <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function StudentCoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
        </div>
      }
    >
      <BrowseCoursesContent />
    </Suspense>
  );
}
