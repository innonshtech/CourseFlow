"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Loader2, Tag } from "lucide-react";
import { createCategorySchema, UpdateCategorySchemaInput, slugify } from "@/validators/category";
import { Category } from "@/types/category";
import { cn } from "@/lib/utils";
import { z } from "zod";

type FormValues = z.infer<typeof createCategorySchema>;

export interface CategoryFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: FormValues) => Promise<void>;
  initialData?: Category | null;
  isSubmitting: boolean;
}

export function CategoryForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isSubmitting,
}: CategoryFormProps) {
  const isEditing = !!initialData;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      image: "",
      isActive: true,
    },
  });

  // Populate on edit
  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name,
        slug: initialData.slug,
        description: initialData.description ?? "",
        image: initialData.image ?? "",
        isActive: initialData.isActive,
      });
    } else {
      reset({ name: "", slug: "", description: "", image: "", isActive: true });
    }
  }, [initialData, reset, isOpen]);

  // Auto-generate slug from name when creating
  const nameValue = watch("name");
  useEffect(() => {
    if (!isEditing && nameValue) {
      setValue("slug", slugify(nameValue), { shouldValidate: true });
    }
  }, [nameValue, isEditing, setValue]);

  if (!isOpen) return null;

  const inputClass = (hasError: boolean) =>
    cn(
      "w-full h-10 px-3 text-sm bg-white border rounded-xl text-slate-900 placeholder:text-slate-400 outline-none transition-colors",
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
        : "border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
    );

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
    >
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <Tag className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {isEditing ? "Edit Category" : "New Category"}
              </h2>
              <p className="text-xs text-slate-500">
                {isEditing ? "Update category details" : "Add a new course category"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="h-8 w-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-5 space-y-4">
          {/* Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Category Name <span className="text-red-500">*</span>
            </label>
            <input
              {...register("name")}
              placeholder="e.g. Web Development"
              className={inputClass(!!errors.name)}
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Slug */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Slug <span className="text-red-500">*</span>
            </label>
            <input
              {...register("slug")}
              placeholder="web-development"
              className={inputClass(!!errors.slug)}
            />
            {errors.slug ? (
              <p className="text-xs text-red-500">{errors.slug.message}</p>
            ) : (
              <p className="text-xs text-slate-400">
                Auto-generated from name. URL-safe: lowercase letters, numbers, hyphens.
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Description
            </label>
            <textarea
              {...register("description")}
              placeholder="Brief description of this category…"
              rows={3}
              className={cn(
                inputClass(!!errors.description),
                "h-auto resize-none py-2.5"
              )}
            />
            {errors.description && (
              <p className="text-xs text-red-500">{errors.description.message}</p>
            )}
          </div>

          {/* Image URL */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Image URL
            </label>
            <input
              {...register("image")}
              placeholder="https://…"
              type="url"
              className={inputClass(!!errors.image)}
            />
            {errors.image && (
              <p className="text-xs text-red-500">{errors.image.message}</p>
            )}
          </div>

          {/* isActive toggle */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <input
              type="checkbox"
              id="isActive"
              {...register("isActive")}
              className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
            />
            <label htmlFor="isActive" className="flex-1 text-sm text-slate-700 cursor-pointer select-none">
              <span className="font-semibold">Active</span>
              <span className="text-slate-400 ml-1.5 text-xs">
                (visible to students and creators)
              </span>
            </label>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="h-9 px-4 text-sm font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-9 px-5 text-sm font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {isEditing ? "Save Changes" : "Create Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
