import axios from "axios";
import { ApiResponse } from "@/types/api";
import { CreatorProfile } from "@/types/creator";

class CreatorClientService {
  async getCreators(limit = 12): Promise<ApiResponse<{ creators: CreatorProfile[] }>> {
    const response = await axios.get<ApiResponse<{ creators: CreatorProfile[] }>>(
      `/api/creators?limit=${limit}`
    );
    return response.data;
  }

  async getCreatorById(id: string): Promise<ApiResponse<CreatorProfile>> {
    const response = await axios.get<ApiResponse<CreatorProfile>>(`/api/creators/${id}`);
    return response.data;
  }
}

export const creatorClientService = new CreatorClientService();
