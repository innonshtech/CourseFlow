"use client";

import React from "react";
import { CheckCircle2, Sparkles, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface CompletedBadgeProps {
  completionDate?: string | Date | null;
  size?: "sm" | "md";
  className?: string;
}

export function CompletedBadge({
  completionDate,
  size = "md",
  className,
}: CompletedBadgeProps) {
  const formattedDate = completionDate
    ? new Date(completionDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs select-none",
        size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
        className
      )}
    >
      <CheckCircle2 className={cn("fill-emerald-600 text-white shrink-0", size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4")} />
      <span>Course Completed</span>
      {formattedDate && (
        <span className="font-normal opacity-80 border-l border-emerald-300 pl-1.5 ml-0.5">
          {formattedDate}
        </span>
      )}
    </div>
  );
}
