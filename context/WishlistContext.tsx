"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { wishlistClientService, WishlistItem } from "@/services/wishlist";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { toast } from "sonner";

interface WishlistContextType {
  wishlistItems: WishlistItem[];
  wishlistCourseIds: Set<string>;
  count: number;
  isLoading: boolean;
  isInWishlist: (courseId: string) => boolean;
  addToWishlist: (courseId: string) => Promise<boolean>;
  removeFromWishlist: (courseId: string) => Promise<boolean>;
  toggleWishlist: (courseId: string) => Promise<boolean>;
  refreshWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const isStudent = isAuthenticated && user?.role === Role.STUDENT;

  const fetchWishlist = useCallback(async () => {
    if (!isStudent) {
      setWishlistItems([]);
      return;
    }
    setIsLoading(true);
    try {
      const res = await wishlistClientService.getWishlist();
      if (res.success && res.data) {
        setWishlistItems(res.data.items);
      }
    } catch {
      // Quiet fail if guest or error
    } finally {
      setIsLoading(false);
    }
  }, [isStudent]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const wishlistCourseIds = useMemo(() => {
    return new Set(wishlistItems.map((item) => item.course.id));
  }, [wishlistItems]);

  const isInWishlist = useCallback(
    (courseId: string) => {
      return wishlistCourseIds.has(courseId);
    },
    [wishlistCourseIds]
  );

  const addToWishlist = useCallback(
    async (courseId: string): Promise<boolean> => {
      if (!isAuthenticated) {
        toast.error("Please sign in to save courses to your wishlist");
        return false;
      }
      if (user?.role !== Role.STUDENT) {
        toast.error("Wishlist is only available for student accounts");
        return false;
      }

      try {
        const res = await wishlistClientService.addToWishlist(courseId);
        if (res.success) {
          toast.success("Added to Wishlist", {
            description: "Course saved to your wishlist.",
          });
          await fetchWishlist();
          return true;
        }
      } catch (err: unknown) {
        const message =
          axiosIsError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Failed to add to wishlist";
        toast.error("Wishlist Error", { description: message });
      }
      return false;
    },
    [isAuthenticated, user, fetchWishlist]
  );

  const removeFromWishlist = useCallback(
    async (courseId: string): Promise<boolean> => {
      if (!isStudent) return false;

      try {
        const res = await wishlistClientService.removeFromWishlist(courseId);
        if (res.success) {
          toast.success("Removed from Wishlist", {
            description: "Course removed from your wishlist.",
          });
          await fetchWishlist();
          return true;
        }
      } catch (err: unknown) {
        const message =
          axiosIsError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Failed to remove from wishlist";
        toast.error("Wishlist Error", { description: message });
      }
      return false;
    },
    [isStudent, fetchWishlist]
  );

  const toggleWishlist = useCallback(
    async (courseId: string): Promise<boolean> => {
      if (isInWishlist(courseId)) {
        return await removeFromWishlist(courseId);
      } else {
        return await addToWishlist(courseId);
      }
    },
    [isInWishlist, removeFromWishlist, addToWishlist]
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCourseIds,
        count: wishlistItems.length,
        isLoading,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        refreshWishlist: fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

function axiosIsError(error: unknown): error is { response?: { data?: { message?: string } } } {
  return typeof error === "object" && error !== null && "response" in error;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
