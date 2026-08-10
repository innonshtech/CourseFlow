"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { Course, CourseFilterParams, PaginatedCoursesResponse } from "@/types/course";
import { courseClientService } from "@/services/course";
import { CreateCourseSchemaInput, UpdateCourseSchemaInput } from "@/validators/course";

const DEFAULT_FILTERS: CourseFilterParams = {
  search: "",
  status: "all",
  categoryId: "all",
  level: "all",
  sort: "newest",
  page: 1,
  limit: 10,
};

export function useCreatorCourses() {
  const [data, setData] = useState<PaginatedCoursesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<CourseFilterParams>(DEFAULT_FILTERS);

  const fetchCourses = useCallback(async (params: CourseFilterParams) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await courseClientService.getCourses(params);
      setData(response.data || null);
    } catch {
      setError("Failed to load courses. Please try again.");
      toast.error("Failed to load courses");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses(filters);
  }, [filters, fetchCourses]);

  const updateFilters = useCallback((updates: Partial<CourseFilterParams>) => {
    setFilters((prev) => ({ ...prev, ...updates, page: 1 }));
  }, []);

  const setPage = useCallback((page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  }, []);

  const createCourse = useCallback(
    async (input: CreateCourseSchemaInput): Promise<Course> => {
      const response = await courseClientService.createCourse(input as any);
      const created = (response.data as any)?.course || response.data;
      if (!created || (!created.id && !created.title)) throw new Error("No course returned");
      toast.success("Course created successfully", {
        description: `"${created.title}" has been created.`,
      });
      fetchCourses(filters);
      return created;
    },
    [filters, fetchCourses]
  );

  const updateCourse = useCallback(
    async (id: string, input: UpdateCourseSchemaInput): Promise<Course> => {
      const response = await courseClientService.updateCourse(id, input as any);
      const updated = (response.data as any)?.course || response.data;
      if (!updated || (!updated.id && !updated.title)) throw new Error("No course returned");
      toast.success("Course updated successfully", {
        description: `"${updated.title}" has been updated.`,
      });
      fetchCourses(filters);
      return updated;
    },
    [filters, fetchCourses]
  );

  const deleteCourse = useCallback(
    async (id: string, title: string): Promise<void> => {
      await courseClientService.deleteCourse(id);
      toast.success("Course deleted", {
        description: `"${title}" has been deleted.`,
      });
      fetchCourses(filters);
    },
    [filters, fetchCourses]
  );

  const togglePublishCourse = useCallback(
    async (id: string, title: string): Promise<Course> => {
      const response = await courseClientService.togglePublishCourse(id);
      const updated = (response.data as any)?.course || response.data;
      if (!updated || (!updated.id && !updated.title)) throw new Error("No course returned");
      const status = updated.isPublished ? "published" : "unpublished";
      toast.success(`Course ${status}`, {
        description: `"${title}" is now ${status}.`,
      });
      fetchCourses(filters);
      return updated;
    },
    [filters, fetchCourses]
  );

  const duplicateCourse = useCallback(
    async (id: string, title: string): Promise<Course> => {
      const response = await courseClientService.duplicateCourse(id);
      const duplicated = (response.data as any)?.course || response.data;
      if (!duplicated || (!duplicated.id && !duplicated.title)) throw new Error("No course returned");
      toast.success("Course duplicated", {
        description: `Copy of "${title}" has been created.`,
      });
      fetchCourses(filters);
      return duplicated;
    },
    [filters, fetchCourses]
  );

  return {
    courses: data?.courses ?? [],
    total: data?.total ?? 0,
    page: data?.page ?? 1,
    totalPages: data?.totalPages ?? 1,
    limit: data?.limit ?? 10,
    isLoading,
    error,
    filters,
    updateFilters,
    setPage,
    createCourse,
    updateCourse,
    deleteCourse,
    togglePublishCourse,
    duplicateCourse,
    refetch: () => fetchCourses(filters),
  };
}
