import axios from "axios";
import { ApiResponse } from "@/types/api";
import { Course } from "@/types/course";

export interface CartItem {
  cartItemId: string;
  addedAt: string;
  course: Course;
}

export interface AppliedCoupon {
  id: string;
  code: string;
  description: string | null;
  discount: number;
  isPercentage: boolean;
}

export interface CartSummary {
  totalMrp: number;
  totalDiscount: number;
  subtotal: number;
  couponDiscount: number;
  finalAmount: number;
}

export interface CartResponse {
  items: CartItem[];
  count: number;
  coupon: AppliedCoupon | null;
  summary: CartSummary;
}

class CartClientService {
  /**
   * Fetch student's cart
   */
  async getCart(): Promise<ApiResponse<CartResponse>> {
    const response = await axios.get<ApiResponse<CartResponse>>("/api/cart");
    return response.data;
  }

  /**
   * Add course to cart
   */
  async addToCart(courseId: string): Promise<ApiResponse<{ id: string; courseId: string }>> {
    const response = await axios.post<ApiResponse<{ id: string; courseId: string }>>("/api/cart", {
      courseId,
    });
    return response.data;
  }

  /**
   * Remove course from cart
   */
  async removeFromCart(courseId: string): Promise<ApiResponse<{ success: boolean }>> {
    const response = await axios.delete<ApiResponse<{ success: boolean }>>(
      `/api/cart/${courseId}`
    );
    return response.data;
  }

  /**
   * Clear all items from cart
   */
  async clearCart(): Promise<ApiResponse<{ success: boolean }>> {
    const response = await axios.delete<ApiResponse<{ success: boolean }>>("/api/cart");
    return response.data;
  }

  /**
   * Apply coupon code
   */
  async applyCoupon(code: string): Promise<ApiResponse<{ coupon: AppliedCoupon }>> {
    const cleanCode = typeof code === "string" ? code.trim() : "";
    const response = await axios.post<ApiResponse<{ coupon: AppliedCoupon }>>(
      "/api/cart/apply-coupon",
      { code: cleanCode, couponCode: cleanCode }
    );
    return response.data;
  }

  /**
   * Remove coupon
   */
  async removeCoupon(): Promise<ApiResponse<{ success: boolean }>> {
    const response = await axios.delete<ApiResponse<{ success: boolean }>>(
      "/api/cart/apply-coupon"
    );
    return response.data;
  }
}

export const cartClientService = new CartClientService();
