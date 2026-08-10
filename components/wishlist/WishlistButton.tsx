"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { cn } from "@/lib/utils";

interface WishlistButtonProps {
  courseId: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "icon" | "button";
}

export function WishlistButton({
  courseId,
  className = "",
  size = "md",
  variant = "icon",
}: WishlistButtonProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If logged in as non-student (CREATOR/ADMIN), omit wishlist button
  if (user && user.role !== Role.STUDENT) {
    return null;
  }

  const active = isInWishlist(courseId);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Guest protection: redirect unauthenticated user to login
    if (!user) {
      const currentPath = typeof window !== "undefined" ? window.location.pathname : `/courses/${courseId}`;
      window.location.href = `/login?callbackUrl=${encodeURIComponent(currentPath)}`;
      return;
    }

    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await toggleWishlist(courseId);
    } finally {
      setIsSubmitting(false);
    }
  };

  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={isSubmitting}
        aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
        className={cn(
          "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 border outline-none",
          active
            ? "bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100"
            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          className
        )}
      >
        <Heart
          className={cn(
            iconSizes[size],
            "transition-transform duration-200",
            active ? "fill-rose-500 text-rose-500 scale-110" : "text-slate-400"
          )}
        />
        <span>{active ? "Saved in Wishlist" : "Add to Wishlist"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isSubmitting}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      title={active ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "p-2 rounded-full backdrop-blur-xs transition-all duration-200 outline-none shadow-xs",
        active
          ? "bg-white text-rose-500 border border-rose-100 hover:bg-rose-50"
          : "bg-white/90 text-slate-400 hover:text-rose-500 hover:bg-white border border-slate-200/60",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
    >
      <Heart
        className={cn(
          iconSizes[size],
          "transition-transform duration-200",
          active ? "fill-rose-500 text-rose-500 scale-110" : ""
        )}
      />
    </button>
  );
}
