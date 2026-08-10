import { ApiResponse } from "@/types/api";
import { CreatorAnalyticsSummary } from "@/types/analytics";

export const analyticsClientService = {
  getCreatorAnalytics: async (): Promise<ApiResponse<CreatorAnalyticsSummary>> => {
    const res = await fetch("/api/creator/analytics", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Failed to fetch creator analytics");
    }

    return data;
  },
};
