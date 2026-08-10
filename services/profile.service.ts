import axios from "axios";
import { ApiResponse } from "@/types/api";
import { UserProfileDto } from "@/types/profile";
import { UpdateProfileSchemaInput, ChangePasswordSchemaInput } from "@/validators/profile";

export class ProfileService {
  async getProfile(): Promise<ApiResponse<{ profile: UserProfileDto }>> {
    const response = await axios.get<ApiResponse<{ profile: UserProfileDto }>>("/api/profile");
    return response.data;
  }

  async updateProfile(data: UpdateProfileSchemaInput): Promise<ApiResponse<{ profile: UserProfileDto }>> {
    const response = await axios.patch<ApiResponse<{ profile: UserProfileDto }>>("/api/profile", data);
    return response.data;
  }

  async changePassword(data: ChangePasswordSchemaInput): Promise<ApiResponse<{ message: string }>> {
    const response = await axios.post<ApiResponse<{ message: string }>>("/api/profile/change-password", data);
    return response.data;
  }
}

export const profileService = new ProfileService();
