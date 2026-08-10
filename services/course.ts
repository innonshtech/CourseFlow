import axios from "axios";
import { ApiResponse } from "@/types/api";
import {
  Course,
  CreateCourseInput,
  UpdateCourseInput,
  CourseFilterParams,
  PaginatedCoursesResponse,
} from "@/types/course";

class CourseClientService {
  /**
   * Alias for getCreatorCourses for backwards compatibility
   */
  async getCourses(
    params: CourseFilterParams = {}
  ): Promise<ApiResponse<PaginatedCoursesResponse>> {
    return this.getCreatorCourses(params);
  }

  /**
   * Creator Courses list (scope=creator)
   */
  async getCreatorCourses(
    params: CourseFilterParams = {}
  ): Promise<ApiResponse<PaginatedCoursesResponse>> {
    const query = new URLSearchParams();
    query.set("scope", "creator");
    if (params.search) query.set("search", params.search);
    if (params.status) query.set("status", params.status);
    if (params.categoryId) query.set("categoryId", params.categoryId);
    if (params.level) query.set("level", params.level);
    if (params.sort) query.set("sort", params.sort);
    if (params.page) query.set("page", String(params.page));
    if (params.limit) query.set("limit", String(params.limit));

    const response = await axios.get<ApiResponse<PaginatedCoursesResponse>>(
      `/api/courses?${query.toString()}`
    );
    return response.data;
  }

  /**
   * Student Course Discovery list (strictly published courses)
   */
  async getPublishedCourses(
    params: CourseFilterParams = {}
  ): Promise<ApiResponse<PaginatedCoursesResponse>> {
    const query = new URLSearchParams();
    if (params.search) query.set("search", params.search);
    if (params.categoryId) query.set("categoryId", params.categoryId);
    if (params.creatorId) query.set("creatorId", params.creatorId);
    if (params.level) query.set("level", params.level);
    if (params.language) query.set("language", params.language);
    if (params.priceType) query.set("priceType", params.priceType);
    if (params.sort) query.set("sort", params.sort);
    if (params.page) query.set("page", String(params.page));
    if (params.limit) query.set("limit", String(params.limit));

    const response = await axios.get<ApiResponse<PaginatedCoursesResponse>>(
      `/api/courses?${query.toString()}`
    );
    return response.data;
  }

  /**
   * Get single course details (for creator owner with scope=creator, or for student view)
   */
  async getCourseById(id: string, isCreatorScope = false): Promise<ApiResponse<{ course: Course }>> {
    const url = isCreatorScope ? `/api/courses/${id}?scope=creator` : `/api/courses/${id}`;
    const response = await axios.get<ApiResponse<{ course: Course }>>(url);
    return response.data;
  }

  async createCourse(data: CreateCourseInput): Promise<ApiResponse<{ course: Course }>> {
    const response = await axios.post<ApiResponse<{ course: Course }>>(
      "/api/courses",
      data
    );
    return response.data;
  }

  async updateCourse(
    id: string,
    data: UpdateCourseInput
  ): Promise<ApiResponse<{ course: Course }>> {
    const response = await axios.put<ApiResponse<{ course: Course }>>(
      `/api/courses/${id}`,
      data
    );
    return response.data;
  }

  async deleteCourse(id: string): Promise<ApiResponse<{ course: Course }>> {
    const response = await axios.delete<ApiResponse<{ course: Course }>>(
      `/api/courses/${id}`
    );
    return response.data;
  }

  async togglePublishCourse(id: string): Promise<ApiResponse<{ course: Course }>> {
    const response = await axios.patch<ApiResponse<{ course: Course }>>(
      `/api/courses/${id}/publish`
    );
    return response.data;
  }

  async duplicateCourse(id: string): Promise<ApiResponse<{ course: Course }>> {
    const response = await axios.patch<ApiResponse<{ course: Course }>>(
      `/api/courses/${id}/duplicate`
    );
    return response.data;
  }
}

export const courseClientService = new CourseClientService();
