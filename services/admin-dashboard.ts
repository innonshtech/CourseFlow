import { ApiResponse } from "@/types/api";
import { AdminPlatformOverview } from "@/types/admin-dashboard";

/**
 * Helper function to safely execute fetch and parse JSON.
 * Validates response status (res.ok) and Content-Type header before parsing JSON
 * to prevent SyntaxError ("Unexpected token '<', <!DOCTYPE... is not valid JSON").
 */
async function safeFetchJson<T>(url: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const res = await fetch(url, options);
  const contentType = res.headers.get("content-type") || "";

  if (!res.ok) {
    if (contentType.includes("application/json")) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || `Request failed with status ${res.status}`);
    } else {
      throw new Error(`Server returned HTTP ${res.status}. Please check backend service status.`);
    }
  }

  if (!contentType.includes("application/json")) {
    throw new Error("Invalid response format received from server.");
  }

  return res.json();
}

export const adminDashboardClientService = {
  getOverview: async (): Promise<ApiResponse<AdminPlatformOverview>> => {
    return safeFetchJson<AdminPlatformOverview>("/api/admin/dashboard");
  },

  getUsers: async (params?: { role?: string; search?: string; page?: number; limit?: number }) => {
    const query = new URLSearchParams();
    if (params?.role) query.set("role", params.role);
    if (params?.search) query.set("search", params.search);
    if (params?.page) query.set("page", params.page.toString());
    if (params?.limit) query.set("limit", params.limit.toString());

    return safeFetchJson<any>(`/api/admin/users?${query.toString()}`);
  },

  updateUserRole: async (userId: string, role: string) => {
    return safeFetchJson<any>("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, role }),
    });
  },

  getCourses: async (params?: { status?: string; categoryId?: string; search?: string; sort?: string; page?: number; limit?: number }) => {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (params?.categoryId) query.set("categoryId", params.categoryId);
    if (params?.search) query.set("search", params.search);
    if (params?.sort) query.set("sort", params.sort);
    if (params?.page) query.set("page", params.page.toString());
    if (params?.limit) query.set("limit", params.limit.toString());

    return safeFetchJson<any>(`/api/admin/courses?${query.toString()}`);
  },

  getCourseDetails: async (courseId: string) => {
    return safeFetchJson<any>(`/api/admin/courses/${courseId}`);
  },

  toggleCoursePublish: async (courseId: string, isPublished: boolean) => {
    return safeFetchJson<any>("/api/admin/courses", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, isPublished }),
    });
  },

  deleteCourse: async (courseId: string) => {
    return safeFetchJson<any>(`/api/admin/courses?courseId=${courseId}`, { method: "DELETE" });
  },

  getCategories: async (search?: string) => {
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    return safeFetchJson<any>(`/api/admin/categories${query}`);
  },

  createCategory: async (categoryData: { name: string; description?: string; icon?: string }) => {
    return safeFetchJson<any>("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(categoryData),
    });
  },

  updateCategory: async (categoryData: { id: string; name?: string; description?: string; icon?: string; isActive?: boolean }) => {
    return safeFetchJson<any>("/api/admin/categories", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(categoryData),
    });
  },

  deleteCategory: async (id: string) => {
    return safeFetchJson<any>(`/api/admin/categories?id=${id}`, { method: "DELETE" });
  },

  getPayments: async (params?: { status?: string; search?: string; page?: number; limit?: number }) => {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (params?.search) query.set("search", params.search);
    if (params?.page) query.set("page", params.page.toString());
    if (params?.limit) query.set("limit", params.limit.toString());

    return safeFetchJson<any>(`/api/admin/payments?${query.toString()}`);
  },

  getCoupons: async () => {
    return safeFetchJson<any>("/api/admin/coupons");
  },

  createCoupon: async (couponData: any) => {
    return safeFetchJson<any>("/api/admin/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(couponData),
    });
  },

  toggleCouponStatus: async (couponId: string, isActive: boolean) => {
    return safeFetchJson<any>("/api/admin/coupons", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ couponId, isActive }),
    });
  },

  deleteCoupon: async (id: string) => {
    return safeFetchJson<any>(`/api/admin/coupons?id=${id}`, { method: "DELETE" });
  },
};
