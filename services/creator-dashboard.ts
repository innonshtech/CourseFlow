import { ApiResponse } from "@/types/api";
import { CreatorDashboardData } from "@/types/creator-dashboard";

export const creatorDashboardClientService = {
  getDashboardData: async (): Promise<ApiResponse<CreatorDashboardData>> => {
    const res = await fetch("/api/creator/dashboard", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Failed to fetch creator dashboard");
    }

    return data;
  },
};
