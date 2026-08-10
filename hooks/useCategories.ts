"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { Category, CategoryFilterParams, PaginatedCategoriesResponse } from "@/types/category";
import { categoryClientService } from "@/services/category";
import { CreateCategorySchemaInput, UpdateCategorySchemaInput } from "@/validators/category";

const DEFAULT_FILTERS: CategoryFilterParams = {
  search: "",
  status: "all",
  sort: "newest",
  page: 1,
  limit: 10,
};

export function useCategories() {
  const [data, setData] = useState<PaginatedCategoriesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<CategoryFilterParams>(DEFAULT_FILTERS);

  const fetchCategories = useCallback(async (params: CategoryFilterParams) => {
    setIsLoading(true);
    try {
      const response = await categoryClientService.getCategories(params);
      setData(response.data || null);
    } catch {
      toast.error("Failed to load categories");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories(filters);
  }, [filters, fetchCategories]);

  const updateFilters = useCallback((updates: Partial<CategoryFilterParams>) => {
    setFilters((prev) => ({ ...prev, ...updates, page: 1 }));
  }, []);

  const setPage = useCallback((page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  }, []);

  const createCategory = useCallback(
    async (input: CreateCategorySchemaInput): Promise<Category> => {
      const response = await categoryClientService.createCategory(input);
      if (!response.data?.category) throw new Error("No category returned");
      toast.success("Category created", {
        description: `"${response.data.category.name}" has been created.`,
      });
      fetchCategories(filters);
      return response.data.category;
    },
    [filters, fetchCategories]
  );

  const updateCategory = useCallback(
    async (id: string, input: UpdateCategorySchemaInput): Promise<Category> => {
      const response = await categoryClientService.updateCategory(id, input);
      if (!response.data?.category) throw new Error("No category returned");
      toast.success("Category updated", {
        description: `"${response.data.category.name}" has been updated.`,
      });
      fetchCategories(filters);
      return response.data.category;
    },
    [filters, fetchCategories]
  );

  const deleteCategory = useCallback(
    async (id: string, name: string): Promise<void> => {
      await categoryClientService.deleteCategory(id);
      toast.success("Category deactivated", {
        description: `"${name}" has been deactivated.`,
      });
      fetchCategories(filters);
    },
    [filters, fetchCategories]
  );

  const restoreCategory = useCallback(
    async (id: string, name: string): Promise<void> => {
      await categoryClientService.restoreCategory(id);
      toast.success("Category restored", {
        description: `"${name}" has been restored.`,
      });
      fetchCategories(filters);
    },
    [filters, fetchCategories]
  );

  return {
    categories: data?.categories ?? [],
    total: data?.total ?? 0,
    page: data?.page ?? 1,
    totalPages: data?.totalPages ?? 1,
    limit: data?.limit ?? 10,
    isLoading,
    filters,
    updateFilters,
    setPage,
    createCategory,
    updateCategory,
    deleteCategory,
    restoreCategory,
    refetch: () => fetchCategories(filters),
  };
}
