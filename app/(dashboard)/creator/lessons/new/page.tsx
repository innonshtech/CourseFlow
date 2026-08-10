"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { courseClientService } from "@/services/course";

export default function StandaloneNewLessonRedirectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const courseIdParam = searchParams?.get("courseId");

  useEffect(() => {
    if (courseIdParam) {
      router.replace(`/creator/courses/${courseIdParam}/lessons/new`);
      return;
    }

    courseClientService
      .getCourses({ limit: 100 })
      .then((res) => {
        const courses = res.data?.courses || [];
        if (courses.length > 0) {
          router.replace(`/creator/courses/${courses[0].id}/lessons/new`);
        } else {
          toast.info("Please create a course before adding lessons.");
          router.replace("/creator/courses/new");
        }
      })
      .catch(() => {
        toast.error("Failed to load courses");
        router.replace("/creator/courses");
      });
  }, [courseIdParam, router]);

  return (
    <div className="py-24 text-center text-slate-400 flex flex-col items-center justify-center space-y-3">
      <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      <p className="text-base font-semibold text-slate-600">Redirecting to lesson editor...</p>
    </div>
  );
}
