"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Course } from "@/types/course";
import { Lesson } from "@/types/lesson";
import { courseClientService } from "@/services/course";
import { lessonClientService } from "@/services/lesson";
import { LessonForm } from "@/components/lesson/LessonForm";
import { createLessonSchema } from "@/validators/lesson";
import { z } from "zod";

type FormValues = z.infer<typeof createLessonSchema>;

export default function EditLessonPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params?.id as string;
  const lessonId = params?.lessonId as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!courseId || !lessonId) return;

    setIsLoading(true);
    Promise.all([
      courseClientService.getCourseById(courseId),
      lessonClientService.getLessonById(lessonId),
    ])
      .then(([courseRes, lessonRes]) => {
        const fetchedCourse = (courseRes.data as any)?.course || courseRes.data;
        const fetchedLesson = (lessonRes.data as any)?.lesson || lessonRes.data;
        if (fetchedCourse) setCourse(fetchedCourse);
        if (fetchedLesson) setLesson(fetchedLesson);
      })
      .catch(() => {
        toast.error("Lesson or course not found");
        router.push(`/creator/courses/${courseId}/lessons`);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [courseId, lessonId, router]);

  const handleSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      const res = await lessonClientService.updateLesson(lessonId, values);
      const updatedLesson = (res.data as any)?.lesson || res.data;
      if (updatedLesson) {
        toast.success("Lesson updated successfully");
        router.push(`/creator/courses/${courseId}/lessons`);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null && "response" in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : "Failed to update lesson";
      toast.error("Failed to update lesson", { description: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-20 text-center text-slate-400 flex flex-col items-center">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
        <p className="text-xs font-semibold text-slate-600">Loading lesson details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <LessonForm
        initialData={lesson}
        courseId={courseId}
        courseTitle={course?.title}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitLabel="Update Lesson"
      />
    </div>
  );
}
