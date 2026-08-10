"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  progress: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  variant?: "default" | "success" | "amber";
  className?: string;
}

export function ProgressBar({
  progress,
  size = "md",
  showLabel = false,
  variant = "default",
  className,
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, Math.round(progress)));

  const sizeClasses = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  const variantClasses = {
    default: "bg-blue-600",
    success: "bg-emerald-500",
    amber: "bg-amber-500",
  };

  const autoVariant =
    variant === "default" && clampedProgress === 100
      ? "bg-emerald-500"
      : variantClasses[variant];

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-semibold">
          <span className="text-slate-600">Progress</span>
          <span className={clampedProgress === 100 ? "text-emerald-600 font-bold" : "text-blue-600"}>
            {clampedProgress}%
          </span>
        </div>
      )}
      <div
        className={cn(
          "w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/60",
          sizeClasses[size]
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-300 ease-out",
            autoVariant
          )}
          style={{ width: `${clampedProgress}%` }}
          role="progressbar"
          aria-valuenow={clampedProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
