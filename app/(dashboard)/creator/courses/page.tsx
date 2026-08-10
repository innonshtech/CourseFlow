"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, BookOpen, RefreshCw } from "lucide-react";
import { useCreatorCourses } from "@/hooks/useCreatorCourses";
import { CourseSearch } from "@/components/course/CourseSearch";
import { CourseFilters } from "@/components/course/CourseFilters";
import { CourseTable } from "@/components/course/CourseTable";
import { CourseConfirmModal } from "@/components/course/CourseConfirmModal";
import { Pagination } from "@/components/category/Pagination";
import { Course } from "@/types/course";
import { Category } from "@/types/category";
import { categoryClientService } from "@/services/category";

export default function CreatorCoursesPage() {
  const {
    courses,
    total,
    page,
    totalPages,
    limit,
    isLoading,
    filters,
    updateFilters,
    setPage,
    deleteCourse,
    togglePublishCourse,
    duplicateCourse,
    refetch,
  } = useCreatorCourses();

  // Load categories for filter dropdown
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => {
    categoryClientService
      .getCategories({ limit: 100, status: "active" })
      .then((res) => {
        if (res.data?.categories) setCategories(res.data.categories);
      })
      .catch(() => {});
  }, []);

  // Modal states
  const [deletingCourse, setDeletingCourse] = useState<Course | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [duplicatingCourse, setDuplicatingCourse] = useState<Course | null>(null);
  const [isDuplicating, setIsDuplicating] = useState(false);

  // Delete Handler
  const handleConfirmDelete = async () => {
    if (!deletingCourse) return;
    setIsDeleting(true);
    try {
      await deleteCourse(deletingCourse.id, deletingCourse.title);
      setDeletingCourse(null);
    } catch {
      // Toast handled inside hook
    } finally {
      setIsDeleting(false);
    }
  };

  // Duplicate Handler
  const handleConfirmDuplicate = async () => {
    if (!duplicatingCourse) return;
    setIsDuplicating(true);
    try {
      await duplicateCourse(duplicatingCourse.id, duplicatingCourse.title);
      setDuplicatingCourse(null);
    } catch {
      // Toast handled inside hook
    } finally {
      setIsDuplicating(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              My Courses
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage your course catalog, edit curriculum, and control publishing status.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isLoading}
            aria-label="Refresh list"
            className="h-10 w-10 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          <Link
            href="/creator/courses/new"
            className="h-10 px-4 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Course
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CourseSearch
            value={filters.search || ""}
            onChange={(search) => updateFilters({ search })}
          />
          <CourseFilters
            status={filters.status}
            categoryId={filters.categoryId}
            level={filters.level}
            sort={filters.sort}
            categories={categories}
            onStatusChange={(status) => updateFilters({ status })}
            onCategoryChange={(categoryId) => updateFilters({ categoryId })}
            onLevelChange={(level) => updateFilters({ level })}
            onSortChange={(sort) => updateFilters({ sort })}
          />
        </div>

        {/* Course Grid/Table View */}
        <CourseTable
          courses={courses}
          isLoading={isLoading}
          onPublishToggle={(course) => togglePublishCourse(course.id, course.title)}
          onDuplicate={(course) => setDuplicatingCourse(course)}
          onDelete={(course) => setDeletingCourse(course)}
        />

        {/* Pagination */}
        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={limit}
          onPageChange={setPage}
        />
      </div>

      {/* Delete Confirmation Modal */}
      <CourseConfirmModal
        isOpen={!!deletingCourse}
        onClose={() => setDeletingCourse(null)}
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
        variant="danger"
        title="Delete Course?"
        description={`Are you sure you want to delete "${deletingCourse?.title}"? This action cannot be undone.`}
        confirmLabel="Delete Course"
      />

      {/* Duplicate Confirmation Modal */}
      <CourseConfirmModal
        isOpen={!!duplicatingCourse}
        onClose={() => setDuplicatingCourse(null)}
        onConfirm={handleConfirmDuplicate}
        isLoading={isDuplicating}
        variant="duplicate"
        title="Duplicate Course?"
        description={`Do you want to create a copy of "${duplicatingCourse?.title}"? The copy will be saved as a draft.`}
        confirmLabel="Duplicate Course"
      />
    </div>
  );
}
