"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { AlertTriangle, Loader2 } from "lucide-react";

export interface DeleteCategoryDialogProps {
  open: boolean;
  categoryName: string;
  courseCount?: number;
  isDeleting?: boolean;
  error?: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteCategoryDialog: React.FC<DeleteCategoryDialogProps> = ({
  open,
  categoryName,
  courseCount = 0,
  isDeleting = false,
  error = null,
  onClose,
  onConfirm,
}) => {
  if (!open) return null;

  const hasCourses = courseCount > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
        {/* Icon + Title */}
        <div className="flex items-start gap-4">
          <div className="shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
            <AlertTriangle
              className="w-5 h-5 text-red-600"
              aria-hidden="true"
            />
          </div>
          <div>
            <h3
              id="delete-dialog-title"
              className="text-base font-bold text-slate-900"
            >
              Delete Category
            </h3>
            <p
              id="delete-dialog-description"
              className="mt-1 text-sm text-slate-600"
            >
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-900">
                &ldquo;{categoryName}&rdquo;
              </span>
              ? This action cannot be undone.
            </p>
          </div>
        </div>

        {/* Warning: courses are linked */}
        {hasCourses && (
          <div className="px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm">
            <span className="font-semibold">{courseCount}</span> course
            {courseCount !== 1 ? "s are" : " is"} linked to this category. You
            must reassign or remove those courses before deleting.
          </div>
        )}

        {/* Server-side error */}
        {error && (
          <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-1">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isDeleting}
            aria-label="Cancel delete"
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={onConfirm}
            disabled={isDeleting || hasCourses}
            aria-label="Confirm delete"
          >
            {isDeleting ? (
              <>
                <Loader2
                  className="w-4 h-4 animate-spin mr-1.5"
                  aria-hidden="true"
                />
                Deleting…
              </>
            ) : (
              "Delete Category"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
