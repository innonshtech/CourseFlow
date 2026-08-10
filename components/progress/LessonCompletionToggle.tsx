"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { progressClientService } from "@/services/progress";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface LessonCompletionToggleProps {
  lessonId: string;
  isCompleted: boolean;
  isEnrolled: boolean;
  onToggle?: (newStatus: boolean, updatedData?: any) => void;
  variant?: "button" | "checkbox";
  className?: string;
}

export function LessonCompletionToggle({
  lessonId,
  isCompleted: initialIsCompleted,
  isEnrolled,
  onToggle,
  variant = "button",
  className,
}: LessonCompletionToggleProps) {
  const [isCompleted, setIsCompleted] = useState(initialIsCompleted);
  const [isLoading, setIsLoading] = useState(false);

  // Sync state if prop changes
  React.useEffect(() => {
    setIsCompleted(initialIsCompleted);
  }, [initialIsCompleted]);

  const handleToggle = async () => {
    if (!isEnrolled) {
      toast.info("Enroll in course to track lesson progress");
      return;
    }
    if (isLoading) return;

    setIsLoading(true);
    const targetStatus = !isCompleted;

    try {
      const res = await progressClientService.patchLessonProgress(lessonId, targetStatus);
      if (res.success && res.data) {
        setIsCompleted(res.data.isCompleted);
        toast.success(
          res.data.isCompleted ? "Lesson Marked as Complete!" : "Lesson Marked as Incomplete"
        );
        onToggle?.(res.data.isCompleted, res.data);
      } else {
        toast.error(res.message || "Failed to update lesson progress");
      }
    } catch {
      toast.error("Failed to update lesson progress");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isEnrolled) return null;

  if (variant === "checkbox") {
    return (
      <button
        type="button"
        onClick={handleToggle}
        disabled={isLoading}
        aria-label={isCompleted ? "Mark lesson incomplete" : "Mark lesson complete"}
        className={cn(
          "inline-flex items-center gap-2 text-xs font-semibold rounded-lg p-1.5 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500",
          isCompleted ? "text-emerald-700 hover:bg-emerald-50" : "text-slate-500 hover:bg-slate-100",
          className
        )}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
        ) : isCompleted ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
        ) : (
          <Circle className="w-4 h-4 text-slate-400" />
        )}
        <span>{isCompleted ? "Completed" : "Mark Complete"}</span>
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant={isCompleted ? "secondary" : "primary"}
      size="sm"
      onClick={handleToggle}
      isLoading={isLoading}
      className={cn("h-10 text-xs font-bold shrink-0", className)}
    >
      <CheckCircle2
        className={cn("w-4 h-4", isCompleted ? "text-emerald-600" : "text-white")}
      />
      <span>{isCompleted ? "Completed" : "Mark as Complete"}</span>
    </Button>
  );
}
