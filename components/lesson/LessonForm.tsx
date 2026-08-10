"use client";

import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, Video, FileText, Clock, Eye, Globe, BookOpen, CheckCircle2 } from "lucide-react";
import { createLessonSchema } from "@/validators/lesson";
import { Lesson, CreateLessonInput } from "@/types/lesson";
import { VideoPreview } from "@/components/lesson/VideoPreview";
import { PdfUploadPreview } from "@/components/lesson/PdfUploadPreview";
import { FormLabel } from "@/components/ui/FormLabel";
import { FormError } from "@/components/ui/FormError";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { z } from "zod";

type FormValues = z.infer<typeof createLessonSchema>;

interface LessonFormProps {
  initialData?: Lesson | null;
  courseId: string;
  courseTitle?: string;
  onSubmit: (values: FormValues) => Promise<void>;
  isSubmitting: boolean;
  submitLabel?: string;
}

export function LessonForm({
  initialData,
  courseId,
  courseTitle,
  onSubmit,
  isSubmitting,
  submitLabel = "Save Lesson",
}: LessonFormProps) {
  const router = useRouter();
  const isEditing = !!initialData;

  const {
    register,
    handleSubmit,
    watch,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(createLessonSchema),
    defaultValues: {
      title: "",
      description: "",
      videoUrl: "",
      pdfUrl: null,
      duration: undefined,
      order: undefined,
      isPreview: false,
      isPublished: false,
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        description: initialData.description || "",
        videoUrl: initialData.videoUrl,
        pdfUrl: initialData.pdfUrl || null,
        duration: initialData.duration ?? undefined,
        order: initialData.order,
        isPreview: Boolean(initialData.isPreview),
        isPublished: Boolean(initialData.isPublished),
      });
    }
  }, [initialData, reset]);

  const videoUrlValue = watch("videoUrl");
  const titleValue = watch("title");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header card with Back button */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <button
            type="button"
            onClick={() => router.push(`/creator/courses/${courseId}/lessons`)}
            className="inline-flex items-center text-xs text-slate-500 hover:text-slate-800 transition-colors mb-1 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Course Lessons
          </button>
          <h1 className="text-xl font-bold text-slate-900">
            {isEditing ? "Edit Lesson" : "Create New Lesson"}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push(`/creator/courses/${courseId}/lessons`)}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              submitLabel
            )}
          </Button>
        </div>
      </div>

      {/* Selected Course Banner */}
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-500/40 rounded-2xl p-4 sm:p-5 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
              Selected Course
            </span>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
              {isEditing ? "Editing lesson in:" : "Adding lesson to:"}{" "}
              <span className="text-blue-700 underline decoration-blue-300 underline-offset-2">
                {courseTitle || "Loading course..."}
              </span>
            </h2>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white shadow-xs shrink-0">
          <CheckCircle2 className="w-4 h-4" /> Selected Course
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 cols: Main details & Video */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Info Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Video className="w-4 h-4 text-blue-600" /> Lesson Details
            </h2>

            {/* Title */}
            <div>
              <FormLabel required>Lesson Title</FormLabel>
              <Input
                placeholder="e.g. Introduction to Next.js App Router"
                {...register("title")}
                error={errors.title?.message}
              />
            </div>

            {/* Description */}
            <div>
              <FormLabel>Description (Optional)</FormLabel>
              <textarea
                rows={4}
                placeholder="Brief summary of what students will learn in this lesson..."
                {...register("description")}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors resize-y"
              />
              <FormError message={errors.description?.message} />
            </div>
          </div>

          {/* Video Content Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Video className="w-4 h-4 text-blue-600" /> Video Media
            </h2>

            <div>
              <FormLabel required>Video Upload / URL</FormLabel>
              <Input
                placeholder="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4 or YouTube URL"
                {...register("videoUrl")}
                error={errors.videoUrl?.message}
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Supports direct video files (.mp4, .webm) and YouTube/Vimeo embed links.
              </p>
            </div>

            {/* Video Preview */}
            <div className="pt-2">
              <FormLabel>Video Live Preview</FormLabel>
              <VideoPreview videoUrl={videoUrlValue || ""} title={titleValue || "Lesson Video"} />
            </div>
          </div>

          {/* PDF Notes Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-red-500" /> Lesson Attachments & Notes (PDF)
            </h2>

            <div>
              <FormLabel>PDF Notes Document</FormLabel>
              <Controller
                name="pdfUrl"
                control={control}
                render={({ field }) => (
                  <PdfUploadPreview
                    value={field.value}
                    onChange={(url) => field.onChange(url)}
                    lessonTitle={watch("title")}
                    error={errors.pdfUrl?.message}
                  />
                )}
              />
            </div>
          </div>
        </div>

        {/* Right col: Settings & Options */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <h2 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3">
              Lesson Settings
            </h2>

            {/* Duration */}
            <div>
              <FormLabel>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" /> Duration (in minutes)
                </span>
              </FormLabel>
              <Input
                type="number"
                placeholder="e.g. 15"
                {...register("duration", { valueAsNumber: true })}
                error={errors.duration?.message}
              />
            </div>

            {/* Free Preview Toggle */}
            <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <label htmlFor="isPreview" className="text-xs font-semibold text-slate-800 cursor-pointer flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-blue-600" /> Free Preview Lesson
                </label>
                <p className="text-[11px] text-slate-500">
                  Allow non-enrolled students to watch this lesson for free
                </p>
              </div>
              <input
                id="isPreview"
                type="checkbox"
                {...register("isPreview")}
                className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* Published Toggle */}
            <div className="p-3.5 border border-slate-200 rounded-xl bg-slate-50/50 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <label htmlFor="isPublished" className="text-xs font-semibold text-slate-800 cursor-pointer flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-emerald-600" /> Published Status
                </label>
                <p className="text-[11px] text-slate-500">
                  Visible to enrolled students when published
                </p>
              </div>
              <input
                id="isPublished"
                type="checkbox"
                {...register("isPublished")}
                className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-blue-50/60 rounded-2xl border border-blue-100 p-5 text-xs text-slate-600 space-y-2">
            <h3 className="font-semibold text-blue-900 flex items-center gap-1.5">
              💡 Creator Tips
            </h3>
            <ul className="space-y-1.5 pl-4 list-disc text-[11px]">
              <li>Keep video durations between 5 to 20 minutes for best student retention.</li>
              <li>Attach PDF cheat sheets or slides to enhance learning quality.</li>
              <li>Enable Free Preview on 1-2 introductory lessons to boost course sales!</li>
            </ul>
          </div>
        </div>
      </div>
    </form>
  );
}
