import { ApiResponse } from "@/types/api";
import { StudentDashboardData } from "@/types/student-dashboard";

export const studentDashboardClientService = {
  getDashboardData: async (): Promise<ApiResponse<StudentDashboardData>> => {
    const res = await fetch("/api/student/dashboard", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Failed to fetch student dashboard");
    }

    return data;
  },
};
