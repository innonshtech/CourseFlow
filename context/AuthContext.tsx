"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { UserResponseDto } from "@/types/auth";
import { LoginInput } from "@/validators/auth";
import { authService } from "@/services/auth";

export interface AuthContextType {
  user: UserResponseDto | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginInput) => Promise<UserResponseDto>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<UserResponseDto | null>;
  updateUser: (updatedUser: Partial<UserResponseDto>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  /**
   * Synchronously updates the global in-memory user session state
   */
  const updateUser = useCallback((updatedPartial: Partial<UserResponseDto>) => {
    setUser((prev) => (prev ? { ...prev, ...updatedPartial } : null));
  }, []);

  /**
   * Fetches the currently authenticated user session from GET /api/auth/me
   */
  const refreshUser = useCallback(async (): Promise<UserResponseDto | null> => {
    try {
      setIsLoading(true);
      const response = await authService.getCurrentUser();
      const currentUser = response.data?.user || null;
      setUser(currentUser);
      return currentUser;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Log in user and update global auth state
   */
  const login = async (credentials: LoginInput): Promise<UserResponseDto> => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      const loggedInUser = response.data?.user;
      if (!loggedInUser) {
        throw new Error("Failed to retrieve user details upon login.");
      }
      setUser(loggedInUser);
      return loggedInUser;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Log out user and clear global auth state
   */
  const logout = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setIsLoading(false);
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
  };

  // On initial application load, restore session via GET /api/auth/me
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        refreshUser,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
