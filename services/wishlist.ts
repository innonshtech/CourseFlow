import axios from "axios";
import { ApiResponse } from "@/types/api";
import { Course } from "@/types/course";

export interface WishlistItem {
  wishlistId: string;
  addedAt: string;
  course: Course;
}

export interface WishlistResponse {
  items: WishlistItem[];
  count: number;
}

class WishlistClientService {
  /**
   * Fetch student's wishlist
   */
  async getWishlist(): Promise<ApiResponse<WishlistResponse>> {
    const response = await axios.get<ApiResponse<WishlistResponse>>("/api/wishlist");
    return response.data;
  }

  /**
   * Add course to wishlist
   */
  async addToWishlist(courseId: string): Promise<ApiResponse<{ id: string; courseId: string }>> {
    const response = await axios.post<ApiResponse<{ id: string; courseId: string }>>("/api/wishlist", {
      courseId,
    });
    return response.data;
  }

  /**
   * Remove course from wishlist
   */
  async removeFromWishlist(courseId: string): Promise<ApiResponse<{ success: boolean }>> {
    const response = await axios.delete<ApiResponse<{ success: boolean }>>(
      `/api/wishlist/${courseId}`
    );
    return response.data;
  }
}

export const wishlistClientService = new WishlistClientService();
