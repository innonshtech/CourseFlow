import axios from "axios";
import { ApiResponse } from "@/types/api";
import { Course } from "@/types/course";

export interface CreateOrderResponse {
  isFree: boolean;
  orderId: string;
  razorpayOrderId?: string;
  amount: number; // in paise or 0
  currency: string;
  keyId: string;
  user: {
    name: string;
    email: string;
    phone: string | null;
  } | null;
}

export interface VerifyPaymentResponse {
  success: boolean;
  orderId: string;
  enrolledCoursesCount: number;
}

export interface EnrolledCourseItem {
  enrollmentId: string;
  enrolledAt: string;
  course: Course;
}

export interface EnrollmentsResponse {
  items: EnrolledCourseItem[];
  count: number;
}

class PaymentClientService {
  /**
   * Create Razorpay order for cart checkout
   */
  async createOrder(courseIds?: string[]): Promise<ApiResponse<CreateOrderResponse>> {
    const response = await axios.post<ApiResponse<CreateOrderResponse>>(
      "/api/payment/create-order",
      { courseIds }
    );
    return response.data;
  }

  /**
   * Verify Razorpay payment signature & complete enrollment
   */
  async verifyPayment(payload: {
    orderId: string;
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  }): Promise<ApiResponse<VerifyPaymentResponse>> {
    const response = await axios.post<ApiResponse<VerifyPaymentResponse>>(
      "/api/payment/verify",
      payload
    );
    return response.data;
  }

  /**
   * Get enrolled courses for student ("My Learning")
   */
  async getStudentEnrollments(): Promise<ApiResponse<EnrollmentsResponse>> {
    const response = await axios.get<ApiResponse<EnrollmentsResponse>>("/api/enrollments");
    return response.data;
  }
}

export const paymentClientService = new PaymentClientService();
