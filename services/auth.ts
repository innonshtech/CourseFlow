import { ApiResponse } from "@/types/api";
import { UserResponseDto } from "@/types/auth";
import { LoginInput, RegisterInput } from "@/validators/auth";

const BASE_URL = "/api/auth";

class AuthService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const defaultHeaders: HeadersInit = {
      "Content-Type": "application/json",
    };

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
      credentials: "include", // Ensures HTTP-only auth cookies are sent/received
    };

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, config);
      const data: ApiResponse<T> = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "An unexpected API error occurred");
      }

      return data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("Network or server connection failed");
    }
  }

  /**
   * Authenticates user with email and password via POST /api/auth/login.
   */
  async login(credentials: LoginInput): Promise<ApiResponse<{ user: UserResponseDto }>> {
    return this.request<{ user: UserResponseDto }>("/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  }

  /**
   * Registers a new user via POST /api/auth/register.
   */
  async register(data: RegisterInput): Promise<ApiResponse<{ user: UserResponseDto }>> {
    return this.request<{ user: UserResponseDto }>("/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  /**
   * Logs out the user and clears HTTP-only cookie via POST /api/auth/logout.
   */
  async logout(): Promise<ApiResponse<null>> {
    return this.request<null>("/logout", {
      method: "POST",
    });
  }

  /**
   * Fetches current authenticated user profile via GET /api/auth/me.
   */
  async getCurrentUser(): Promise<ApiResponse<{ user: UserResponseDto }>> {
    return this.request<{ user: UserResponseDto }>("/me", {
      method: "GET",
    });
  }
}

export const authService = new AuthService();
