import axios from "axios";
import { ApiResponse } from "@/types/api";
import {
  Category,
  CreateCategoryInput,
  UpdateCategoryInput,
  CategoryFilterParams,
  PaginatedCategoriesResponse,
} from "@/types/category";

class CategoryClientService {
  async getCategories(
    params: CategoryFilterParams = {}
  ): Promise<ApiResponse<PaginatedCategoriesResponse>> {
    const query = new URLSearchParams();
    if (params.search) query.set("search", params.search);
    if (params.status) query.set("status", params.status);
    if (params.sort) query.set("sort", params.sort);
    if (params.page) query.set("page", String(params.page));
    if (params.limit) query.set("limit", String(params.limit));

    const response = await axios.get<ApiResponse<PaginatedCategoriesResponse>>(
      `/api/categories?${query.toString()}`
    );
    return response.data;
  }

  async getActiveCategories(): Promise<ApiResponse<Category[]>> {
    const res = await this.getCategories({ status: "active", limit: 100 });
    return {
      success: res.success,
      message: res.message,
      data: res.data?.categories || [],
    };
  }

  async getCategoryById(id: string): Promise<ApiResponse<{ category: Category }>> {
    const response = await axios.get<ApiResponse<{ category: Category }>>(
      `/api/categories/${id}`
    );
    return response.data;
  }

  async createCategory(
    data: CreateCategoryInput
  ): Promise<ApiResponse<{ category: Category }>> {
    const response = await axios.post<ApiResponse<{ category: Category }>>(
      "/api/categories",
      data
    );
    return response.data;
  }

  async updateCategory(
    id: string,
    data: UpdateCategoryInput
  ): Promise<ApiResponse<{ category: Category }>> {
    const response = await axios.put<ApiResponse<{ category: Category }>>(
      `/api/categories/${id}`,
      data
    );
    return response.data;
  }

  async deleteCategory(id: string): Promise<ApiResponse<{ category: Category }>> {
    const response = await axios.delete<ApiResponse<{ category: Category }>>(
      `/api/categories/${id}`
    );
    return response.data;
  }

  async restoreCategory(id: string): Promise<ApiResponse<{ category: Category }>> {
    const response = await axios.patch<ApiResponse<{ category: Category }>>(
      `/api/categories/${id}/restore`
    );
    return response.data;
  }
}

export const categoryClientService = new CategoryClientService();
