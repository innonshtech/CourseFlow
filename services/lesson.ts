import axios from "axios";
import { ApiResponse } from "@/types/api";
import {
  Lesson,
  CreateLessonInput,
  UpdateLessonInput,
  LessonFilterParams,
  PaginatedLessonsResponse,
  ReorderLessonItem,
} from "@/types/lesson";

class LessonClientService {
  async getCourseLessons(
    courseId: string,
    params: LessonFilterParams = {}
  ): Promise<ApiResponse<PaginatedLessonsResponse>> {
    const query = new URLSearchParams();
    if (params.search) query.set("search", params.search);
    if (params.status) query.set("status", params.status);
    if (params.isPreview !== undefined) query.set("isPreview", String(params.isPreview));
    if (params.page) query.set("page", String(params.page));
    if (params.limit) query.set("limit", String(params.limit));

    const response = await axios.get<ApiResponse<PaginatedLessonsResponse>>(
      `/api/courses/${courseId}/lessons?${query.toString()}`
    );
    return response.data;
  }

  async getLessonById(id: string): Promise<ApiResponse<{ lesson: Lesson }>> {
    const response = await axios.get<ApiResponse<{ lesson: Lesson }>>(
      `/api/lessons/${id}`
    );
    return response.data;
  }

  async createLesson(
    courseId: string,
    data: CreateLessonInput
  ): Promise<ApiResponse<{ lesson: Lesson }>> {
    const response = await axios.post<ApiResponse<{ lesson: Lesson }>>(
      `/api/courses/${courseId}/lessons`,
      data
    );
    return response.data;
  }

  async updateLesson(
    id: string,
    data: UpdateLessonInput
  ): Promise<ApiResponse<{ lesson: Lesson }>> {
    const response = await axios.put<ApiResponse<{ lesson: Lesson }>>(
      `/api/lessons/${id}`,
      data
    );
    return response.data;
  }

  async deleteLesson(id: string): Promise<ApiResponse<{ lesson: Lesson }>> {
    const response = await axios.delete<ApiResponse<{ lesson: Lesson }>>(
      `/api/lessons/${id}`
    );
    return response.data;
  }

  async togglePublishLesson(
    id: string,
    isPublished?: boolean
  ): Promise<ApiResponse<{ lesson: Lesson }>> {
    const response = await axios.patch<ApiResponse<{ lesson: Lesson }>>(
      `/api/lessons/${id}/publish`,
      isPublished !== undefined ? { isPublished } : {}
    );
    return response.data;
  }

  async reorderLessons(
    courseId: string,
    items: ReorderLessonItem[]
  ): Promise<ApiResponse<{ lessons: Lesson[] }>> {
    const response = await axios.patch<ApiResponse<{ lessons: Lesson[] }>>(
      `/api/lessons/reorder`,
      { courseId, items }
    );
    return response.data;
  }
}

export const lessonClientService = new LessonClientService();
