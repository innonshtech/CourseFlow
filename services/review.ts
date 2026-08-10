import axios from "axios";
import { ApiResponse } from "@/types/api";
import {
  Review,
  CourseReviewsResponse,
  CreateReviewInput,
  UpdateReviewInput,
  ReviewFilterParams,
} from "@/types/review";

export const reviewClientService = {
  /**
   * POST /api/reviews
   * Submit a review for a course (Enrolled students only)
   */
  async createReview(input: CreateReviewInput): Promise<ApiResponse<Review>> {
    const res = await axios.post<ApiResponse<Review>>("/api/reviews", input);
    return res.data;
  },

  /**
   * GET /api/reviews/course/[courseId]
   * Get paginated & sorted reviews for a course
   */
  async getCourseReviews(
    courseId: string,
    params: ReviewFilterParams = {}
  ): Promise<ApiResponse<CourseReviewsResponse>> {
    const res = await axios.get<ApiResponse<CourseReviewsResponse>>(
      `/api/reviews/course/${courseId}`,
      { params }
    );
    return res.data;
  },

  /**
   * PUT /api/reviews/[id]
   * Update an existing review (Author student only)
   */
  async updateReview(
    reviewId: string,
    input: UpdateReviewInput
  ): Promise<ApiResponse<Review>> {
    const res = await axios.put<ApiResponse<Review>>(`/api/reviews/${reviewId}`, input);
    return res.data;
  },

  /**
   * DELETE /api/reviews/[id]
   * Delete an existing review (Author student only)
   */
  async deleteReview(reviewId: string): Promise<ApiResponse<{ deleted: boolean }>> {
    const res = await axios.delete<ApiResponse<{ deleted: boolean }>>(`/api/reviews/${reviewId}`);
    return res.data;
  },
};
