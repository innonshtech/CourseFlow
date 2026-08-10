"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Loader2, BookOpen, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { createCourseSchema, slugify } from "@/validators/course";
import { Course } from "@/types/course";
import { Category } from "@/types/category";
import { cn } from "@/lib/utils";
import { CourseLevel } from "@/types/course";
import { z } from "zod";
import { CourseThumbnailUploader } from "@/components/course/CourseThumbnailUploader";

type FormValues = z.infer<typeof createCourseSchema>;

interface CourseFormProps {
  initialData?: Course | null;
  categories: Category[];
  onSubmit: (values: FormValues) => Promise<void>;
  isSubmitting: boolean;
  submitLabel?: string;
}

export function CourseForm({
  initialData,
  categories,
  onSubmit,
  isSubmitting,
  submitLabel = "Save Course",
}: CourseFormProps) {
  const router = useRouter();
  const isEditing = !!initialData;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      thumbnailUrl: "",
      price: 0,
      discountPrice: null,
      level: CourseLevel.BEGINNER,
      language: "English",
      duration: "10 hours",
      categoryId: categories[0]?.id || "",
      isFreePreview: false,
      isPublished: false,
    },
  });

  // Reset form when initialData or categories load
  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        slug: initialData.slug,
        description: initialData.description,
        thumbnailUrl: initialData.thumbnailUrl || "",
        price: initialData.price,
        discountPrice: initialData.discountPrice ?? null,
        level: initialData.level,
        language: initialData.language,
        duration: initialData.duration,
        categoryId: initialData.categoryId,
        isFreePreview: initialData.isFreePreview,
        isPublished: initialData.isPublished,
      });
    } else if (categories.length > 0) {
      setValue("categoryId", categories[0].id);
    }
  }, [initialData, categories, reset, setValue]);

  // Live auto-slug generation when creating
  const titleValue = watch("title");
  useEffect(() => {
    if (!isEditing && titleValue) {
      setValue("slug", slugify(titleValue), { shouldValidate: true });
    }
  }, [titleValue, isEditing, setValue]);

  const inputClass = (hasError: boolean) =>
    cn(
      "w-full h-10 px-3.5 text-sm bg-white border rounded-xl text-slate-900 placeholder:text-slate-400 outline-none transition-colors",
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
        : "border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header card with Back button */}
      <div className="flex items-center justify-between bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="h-9 w-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center transition-colors"
            title="Go Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {isEditing ? `Edit: ${initialData.title}` : "Create New Course"}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Fill out the course information below to manage your curriculum.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/creator/courses")}
            disabled={isSubmitting}
            className="h-10 px-4 text-xs font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-10 px-5 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all shadow-xs disabled:opacity-60 flex items-center gap-2"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <BookOpen className="w-4 h-4" />
            )}
            {submitLabel}
          </button>
        </div>
      </div>

      {/* Main Grid: Form Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Information Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              General Course Information
            </h2>

            {/* Course Title */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Course Title <span className="text-red-500">*</span>
              </label>
              <input
                {...register("title")}
                placeholder="e.g. Complete Next.js 15 & React Masterclass"
                className={inputClass(!!errors.title)}
              />
              {errors.title && (
                <p className="text-xs text-red-500">{errors.title.message}</p>
              )}
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Course Slug <span className="text-red-500">*</span>
              </label>
              <input
                {...register("slug")}
                placeholder="complete-nextjs-15-react-masterclass"
                className={inputClass(!!errors.slug)}
              />
              {errors.slug ? (
                <p className="text-xs text-red-500">{errors.slug.message}</p>
              ) : (
                <p className="text-xs text-slate-400">
                  URL path for this course. Auto-generated from title.
                </p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Course Description <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("description")}
                rows={6}
                placeholder="Write a comprehensive description of what students will learn in this course…"
                className={cn(inputClass(!!errors.description), "h-auto resize-y py-3")}
              />
              {errors.description && (
                <p className="text-xs text-red-500">{errors.description.message}</p>
              )}
            </div>

            {/* Course Thumbnail Upload (Cloudinary) */}
            <CourseThumbnailUploader
              value={watch("thumbnailUrl")}
              onChange={(url) => setValue("thumbnailUrl", url, { shouldValidate: true })}
              error={errors.thumbnailUrl?.message}
            />
          </div>

          {/* Pricing Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Pricing & Promotions
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Price */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Regular Price ($) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  {...register("price", { valueAsNumber: true })}
                  placeholder="49.99"
                  className={inputClass(!!errors.price)}
                />
                {errors.price && (
                  <p className="text-xs text-red-500">{errors.price.message}</p>
                )}
              </div>

              {/* Discount Price */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Discount Price ($) <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  {...register("discountPrice", {
                    setValueAs: (v) => (v === "" || isNaN(v) ? null : parseFloat(v)),
                  })}
                  placeholder="29.99"
                  className={inputClass(!!errors.discountPrice)}
                />
                {errors.discountPrice && (
                  <p className="text-xs text-red-500">{errors.discountPrice.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Metadata & Toggles */}
        <div className="space-y-6">
          {/* Classification & Properties Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Classification
            </h2>

            {/* Category Select */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                {...register("categoryId")}
                className={inputClass(!!errors.categoryId)}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && (
                <p className="text-xs text-red-500">{errors.categoryId.message}</p>
              )}
            </div>

            {/* Course Level */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Difficulty Level <span className="text-red-500">*</span>
              </label>
              <select {...register("level")} className={inputClass(!!errors.level)}>
                <option value={CourseLevel.BEGINNER}>Beginner</option>
                <option value={CourseLevel.INTERMEDIATE}>Intermediate</option>
                <option value={CourseLevel.ADVANCED}>Advanced</option>
              </select>
              {errors.level && (
                <p className="text-xs text-red-500">{errors.level.message}</p>
              )}
            </div>

            {/* Language */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Language <span className="text-red-500">*</span>
              </label>
              <input
                {...register("language")}
                placeholder="English"
                className={inputClass(!!errors.language)}
              />
              {errors.language && (
                <p className="text-xs text-red-500">{errors.language.message}</p>
              )}
            </div>

            {/* Estimated Duration */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Total Duration <span className="text-red-500">*</span>
              </label>
              <input
                {...register("duration")}
                placeholder="e.g. 14.5 hours"
                className={inputClass(!!errors.duration)}
              />
              {errors.duration && (
                <p className="text-xs text-red-500">{errors.duration.message}</p>
              )}
            </div>
          </div>

          {/* Visibility & Settings Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Settings & Visibility
            </h2>

            {/* Free Preview Toggle */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <input
                type="checkbox"
                id="isFreePreview"
                {...register("isFreePreview")}
                className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
              />
              <label
                htmlFor="isFreePreview"
                className="flex-1 text-xs text-slate-700 cursor-pointer select-none"
              >
                <span className="font-semibold block text-slate-900">Enable Free Preview</span>
                Allow non-subscribers to preview introductory lessons.
              </label>
            </div>

            {/* Publish Status Toggle */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <input
                type="checkbox"
                id="isPublished"
                {...register("isPublished")}
                className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
              />
              <label
                htmlFor="isPublished"
                className="flex-1 text-xs text-slate-700 cursor-pointer select-none"
              >
                <span className="font-semibold block text-slate-900">Publish Immediately</span>
                Make course visible to students on the platform catalog.
              </label>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
