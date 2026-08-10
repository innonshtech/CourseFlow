"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { lessonClientService } from "@/services/lesson";

export default function StandaloneEditLessonRedirectPage() {
  const router = useRouter();
  const params = useParams();
  const lessonId = params?.lessonId as string;

  useEffect(() => {
    if (!lessonId) return;

    lessonClientService
      .getLessonById(lessonId)
      .then((res) => {
        if (res.data?.lesson?.courseId) {
          router.replace(`/creator/courses/${res.data.lesson.courseId}/lessons/${lessonId}/edit`);
        } else {
          toast.error("Lesson not found");
          router.replace("/creator/lessons");
        }
      })
      .catch(() => {
        toast.error("Lesson not found");
        router.replace("/creator/lessons");
      });
  }, [lessonId, router]);

  return (
    <div className="py-24 text-center text-slate-400 flex flex-col items-center justify-center space-y-3">
      <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      <p className="text-base font-semibold text-slate-600">Redirecting to lesson editor...</p>
    </div>
  );
}
