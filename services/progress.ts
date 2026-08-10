import axios from "axios";
import { ApiResponse } from "@/types/api";
import {
  CourseProgressDetails,
  OverallLearningProgress,
  UpdateLessonProgressResult,
} from "@/types/progress";

export const progressClientService = {
  /**
   * PATCH /api/progress/lesson
   * Toggle or update completion status for a lesson.
   */
  async patchLessonProgress(
    lessonId: string,
    isCompleted?: boolean
  ): Promise<ApiResponse<UpdateLessonProgressResult>> {
    const res = await axios.patch<ApiResponse<UpdateLessonProgressResult>>("/api/progress/lesson", {
      lessonId,
      isCompleted,
    });
    return res.data;
  },

  /**
   * GET /api/progress/[courseId]
   * Get detailed progress breakdown for a specific course.
   */
  async getCourseProgress(
    courseId: string
  ): Promise<ApiResponse<CourseProgressDetails>> {
    const res = await axios.get<ApiResponse<CourseProgressDetails>>(`/api/progress/${courseId}`);
    return res.data;
  },

  /**
   * GET /api/progress
   * Get overall student learning progress across all enrolled courses.
   */
  async getOverallProgress(): Promise<ApiResponse<OverallLearningProgress>> {
    const res = await axios.get<ApiResponse<OverallLearningProgress>>("/api/progress");
    return res.data;
  },
};
