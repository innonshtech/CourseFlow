"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CourseForm } from "@/components/course/CourseForm";
import { Category } from "@/types/category";
import { categoryClientService } from "@/services/category";
import { courseClientService } from "@/services/course";
import { CreateCourseSchemaInput } from "@/validators/course";

export default function CreateCoursePage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    categoryClientService
      .getCategories({ limit: 100, status: "active" })
      .then((res) => {
        if (res.data?.categories) setCategories(res.data.categories);
      })
      .catch(() => {
        toast.error("Failed to load categories");
      })
      .finally(() => {
        setIsLoadingCategories(false);
      });
  }, []);

  const handleSubmit = async (values: CreateCourseSchemaInput) => {
    setIsSubmitting(true);
    try {
      const res = await courseClientService.createCourse(values as any);
      const createdCourse = (res.data as any)?.course || res.data;
      if (createdCourse && (createdCourse.id || createdCourse.title)) {
        toast.success("Course created successfully!", {
          description: `"${createdCourse.title}" is ready for curriculum setup.`,
        });
        router.push(`/creator/courses/${createdCourse.id}`);
      } else {
        toast.error("Failed to create course. Please check inputs.");
      }
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "response" in err && (err as any).response?.data?.message
          ? (err as any).response.data.message
          : "Failed to create course. Please check inputs.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingCategories) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
        <p className="text-sm text-slate-500">Loading form setup…</p>
      </div>
    );
  }

  return (
    <div className="pb-12">
      <CourseForm
        categories={categories}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitLabel="Create Course"
      />
    </div>
  );
}
