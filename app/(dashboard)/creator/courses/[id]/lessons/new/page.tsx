"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import { Course } from "@/types/course";
import { courseClientService } from "@/services/course";
import { lessonClientService } from "@/services/lesson";
import { LessonForm } from "@/components/lesson/LessonForm";
import { createLessonSchema } from "@/validators/lesson";
import { z } from "zod";

type FormValues = z.infer<typeof createLessonSchema>;

export default function CreateLessonPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params?.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!courseId) return;
    courseClientService
      .getCourseById(courseId)
      .then((res) => {
        if (res.data?.course) setCourse(res.data.course);
      })
      .catch(() => {
        toast.error("Course not found");
        router.push("/creator/courses");
      });
  }, [courseId, router]);

  const handleSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      const res = await lessonClientService.createLesson(courseId, values);
      const createdLesson = (res.data as any)?.lesson || res.data;
      if (createdLesson) {
        toast.success("Lesson created successfully");
        router.push(`/creator/courses/${courseId}/lessons`);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null && "response" in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : "Failed to create lesson";
      toast.error("Failed to create lesson", { description: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <LessonForm
        courseId={courseId}
        courseTitle={course?.title}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitLabel="Create Lesson"
      />
    </div>
  );
}
