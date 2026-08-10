"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import { CourseForm } from "@/components/course/CourseForm";
import { Course } from "@/types/course";
import { Category } from "@/types/category";
import { categoryClientService } from "@/services/category";
import { courseClientService } from "@/services/course";
import { UpdateCourseSchemaInput } from "@/validators/course";

export default function EditCoursePage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    Promise.all([
      courseClientService.getCourseById(id, true),
      categoryClientService.getCategories({ limit: 100, status: "active" }),
    ])
      .then(([courseRes, catRes]) => {
        const fetchedCourse = (courseRes.data as any)?.course || courseRes.data;
        if (fetchedCourse) setCourse(fetchedCourse);
        if (catRes.data?.categories) setCategories(catRes.data.categories);
      })
      .catch(() => {
        toast.error("Failed to load course details");
        router.push("/creator/courses");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id, router]);

  const handleSubmit = async (values: UpdateCourseSchemaInput) => {
    if (!id) return;
    setIsSubmitting(true);
    try {
      const res = await courseClientService.updateCourse(id, values as any);
      const updatedCourse = (res.data as any)?.course || res.data;
      if (updatedCourse && (updatedCourse.id || updatedCourse.title)) {
        toast.success("Course updated successfully!", {
          description: `"${updatedCourse.title}" has been updated.`,
        });
        router.push(`/creator/courses/${id}`);
      } else {
        toast.error("Failed to update course.");
      }
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "response" in err && (err as any).response?.data?.message
          ? (err as any).response.data.message
          : "Failed to update course.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading || !course) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
        <p className="text-sm text-slate-500">Loading course for editing…</p>
      </div>
    );
  }

  return (
    <div className="pb-12">
      <CourseForm
        initialData={course}
        categories={categories}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitLabel="Save Changes"
      />
    </div>
  );
}
