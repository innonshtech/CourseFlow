"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  BookOpen,
  Clock,
  Star,
  Lock,
  Heart,
  ShoppingCart,
  FileText,
  Eye,
  Loader2,
  AlertCircle,
  X,
  Play,
  CheckCircle2,
  UserCheck,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { CourseDetail } from "@/types/course";
import { courseClientService } from "@/services/course";
import { paymentClientService } from "@/services/payment";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { formatPrice } from "@/utils/currency";
import { Button } from "@/components/ui/Button";

export default function PublicCourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const courseId = resolvedParams.id;
  const router = useRouter();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(`/courses/${courseId}`)}`);
      return;
    }

    if (isAuthLoading) return;

    let isMounted = true;
    setIsLoading(true);

    const promises: [
      ReturnType<typeof courseClientService.getCourseById>,
      Promise<any>
    ] = [
      courseClientService.getCourseById(courseId),
      isAuthenticated ? paymentClientService.getStudentEnrollments().catch(() => null) : Promise.resolve(null),
    ];

    Promise.all(promises)
      .then(([courseRes, enrollmentsRes]) => {
        if (!isMounted) return;
        const fetchedCourse = ((courseRes.data as any)?.course || courseRes.data) as unknown as CourseDetail;
        if (fetchedCourse && (fetchedCourse.id || fetchedCourse.title)) {
          setCourse(fetchedCourse);

          let enrolledStatus = Boolean(fetchedCourse.isEnrolled);
          if (!enrolledStatus && enrollmentsRes?.data?.items) {
            enrolledStatus = enrollmentsRes.data.items.some((item: any) => item.course.id === courseId);
          }
          setIsEnrolled(enrolledStatus);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Failed to load course");
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [courseId, isAuthenticated, isAuthLoading, router]);

  const handleProtectedAction = (actionName: string, lessonId?: string) => {
    // 1. Guest (Not Logged In) -> Redirect to /login
    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=${encodeURIComponent(`/courses/${courseId}`)}`);
      return;
    }

    // 2. Logged-in User
    const isOwner = user?.role === "CREATOR" || user?.role === "ADMIN";

    if (isEnrolled || isOwner) {
      // Enrolled student or Creator/Admin -> Navigate directly to learning workspace
      const targetUrl = lessonId
        ? `/dashboard/courses/${courseId}/learn?lessonId=${lessonId}`
        : `/dashboard/courses/${courseId}/learn`;
      router.push(targetUrl);
    } else {
      // Logged-in Student NOT enrolled -> Navigate to course dashboard purchase/details, NEVER to /login
      if (actionName === "Watch Paid Lesson" || actionName === "Download Notes") {
        toast.info("Enroll in this course to access paid lessons and notes.");
      }
      router.push(`/dashboard/courses/${courseId}`);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto py-24 text-center space-y-3">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
        <p className="text-sm font-semibold text-slate-600">Loading course curriculum & details...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
        <h3 className="text-lg font-bold text-slate-900">Course Not Found</h3>
        <p className="text-sm text-slate-500">{error || "The requested course could not be located."}</p>
        <Link href="/courses" className="inline-block px-5 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl">
          Browse Catalog
        </Link>
      </div>
    );
  }

  const isFree = course.price === 0;
  const hasDiscount = course.discountPrice !== null && course.discountPrice !== undefined && course.discountPrice < course.price;
  const currentPrice = hasDiscount ? course.discountPrice : course.price;
  const lessons = course.lessons || [];
  const reviews = course.reviews || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* ── 1. Course Header Hero ───────────────────────────────────── */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-slate-800 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-blue-600/90 text-white text-xs font-bold rounded-lg border border-blue-400/30">
              {course.category?.name || "Course"}
            </span>
            <span className="px-3 py-1 bg-white/10 text-slate-200 text-xs font-semibold rounded-lg border border-white/10">
              {course.level}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
            {course.title}
          </h1>

          <p className="text-slate-300 text-base leading-relaxed line-clamp-3">
            {course.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm font-medium text-slate-300">
            <div className="flex items-center gap-1.5 font-bold text-amber-400">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{course.averageRating > 0 ? course.averageRating.toFixed(1) : "New"}</span>
              <span className="text-slate-400 font-normal">({course.totalStudents} students enrolled)</span>
            </div>

            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-slate-400" /> {course.totalLessons} Lessons
            </span>
            {course.duration && (
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-slate-400" /> {course.duration}
              </span>
            )}
          </div>

          {/* Creator Snippet */}
          {course.creator && (
            <div className="pt-4 flex items-center gap-3 border-t border-slate-800">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center overflow-hidden relative shrink-0">
                {course.creator.profileImage ? (
                  <Image src={course.creator.profileImage} alt={course.creator.name} fill className="object-cover" unoptimized />
                ) : (
                  course.creator.name.charAt(0)
                )}
              </div>
              <div>
                <p className="text-xs text-slate-400">Instructor</p>
                <span className="text-sm font-bold text-white">
                  {course.creator.displayName || course.creator.name}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Pricing & Protected Action Sidebar Card */}
        <div className="bg-white text-slate-900 rounded-2xl p-6 border border-slate-200 shadow-lg space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="relative aspect-video rounded-xl bg-slate-100 overflow-hidden border border-slate-200">
              {course.thumbnailUrl && !imageError ? (
                <Image
                  src={course.thumbnailUrl}
                  alt={course.title}
                  fill
                  className="object-cover"
                  unoptimized
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white">
                  <BookOpen className="w-8 h-8" />
                </div>
              )}
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-xs text-slate-500 font-bold uppercase">Price</span>
              {isFree ? (
                <span className="text-xl font-extrabold text-emerald-600">FREE</span>
              ) : (
                <div className="flex items-center gap-2">
                  {hasDiscount && (
                    <span className="text-sm text-slate-400 line-through">{formatPrice(course.price)}</span>
                  )}
                  <span className="text-2xl font-extrabold text-slate-900">{formatPrice(currentPrice!)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {isEnrolled ? (
              <Button
                type="button"
                onClick={() => handleProtectedAction("Continue Learning")}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-xl shadow-xs flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" /> Continue Learning
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => handleProtectedAction("Enroll")}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-xl shadow-xs"
              >
                {isFree ? "Enroll for Free" : "Enroll Now"}
              </Button>
            )}

            {!isEnrolled && (
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => handleProtectedAction("Add to Cart")}
                  className="w-full text-sm font-bold"
                >
                  <ShoppingCart className="w-4 h-4 mr-1" /> Add to Cart
                </Button>
                <WishlistButton courseId={course.id} variant="button" size="md" className="w-full" />
              </div>
            )}

            <p className="text-xs text-slate-500 text-center font-medium">
              {!isAuthenticated && "🔒 Sign in to access full course & downloadable notes"}
            </p>
          </div>
        </div>
      </div>

      {/* ── 2. Curriculum & Preview Lessons ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" /> Course Curriculum
            </h2>

            {lessons.length === 0 ? (
              <p className="text-sm text-slate-500 italic">No published lessons available yet.</p>
            ) : (
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {lessons.map((lesson, idx) => (
                  <div key={lesson.id} className="p-4 bg-white flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-base font-semibold text-slate-900 truncate">{lesson.title}</h4>
                        {lesson.duration && (
                          <p className="text-xs text-slate-500 font-medium">{lesson.duration} mins</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {lesson.isPreview ? (
                        <button
                          type="button"
                          onClick={() => setPreviewVideoUrl(lesson.videoUrl)}
                          className="px-3.5 py-1.5 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl border border-purple-200 flex items-center gap-1.5 transition-colors"
                        >
                          <Eye className="w-4 h-4" /> Free Preview
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleProtectedAction("Watch Paid Lesson", lesson.id)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 flex items-center gap-1.5 transition-colors"
                        >
                          {isEnrolled ? (
                            <>
                              <Play className="w-3.5 h-3.5 fill-slate-600" /> Watch
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5 text-slate-400" /> Locked
                            </>
                          )}
                        </button>
                      )}

                      {lesson.pdfUrl && (
                        <button
                          type="button"
                          onClick={() => handleProtectedAction("Download Notes", lesson.id)}
                          className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-xl transition-colors"
                          title="Download PDF Notes"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reviews Section */}
          {reviews.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" /> Student Reviews
              </h2>

              <div className="space-y-3">
                {reviews.map((r) => (
                  <div key={r.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-900">{r.user?.name || "Student"}</p>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className={`w-3.5 h-3.5 ${star <= r.rating ? "fill-amber-400" : "text-slate-200"}`} />
                        ))}
                      </div>
                    </div>
                    {r.comment && <p className="text-sm text-slate-600 italic">&ldquo;{r.comment}&rdquo;</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Instructor Bio & Features */}
        <div className="space-y-6">
          {course.creator && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-2">
                About Instructor
              </h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center overflow-hidden relative shrink-0 border border-blue-200 shadow-2xs">
                  {course.creator.profileImage ? (
                    <Image src={course.creator.profileImage} alt={course.creator.displayName || course.creator.name} fill className="object-cover" unoptimized />
                  ) : (
                    (course.creator.displayName || course.creator.name).charAt(0)
                  )}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{course.creator.displayName || course.creator.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">Verified Instructor</p>
                </div>
              </div>

              {/* Creator Stats */}
              <div className="grid grid-cols-2 gap-2 py-2 px-3 bg-slate-50 rounded-xl border border-slate-200 text-center text-xs font-semibold">
                <div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold">Courses</span>
                  <span className="text-slate-900 font-bold text-sm">
                    {course.creator.totalCourses ?? 1}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold">Rating</span>
                  <span className="text-slate-900 font-bold text-sm flex items-center justify-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {course.creator.rating ? course.creator.rating.toFixed(1) : "New"}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-3 rounded-xl border border-slate-200">
                {course.creator.bio || course.creator.creatorDescription || "Expert instructor delivering top-quality courses."}
              </p>

              <div className="pt-2">
                <Link
                  href={`/student/creators/${course.creator.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs rounded-xl transition-colors shadow-2xs"
                >
                  <UserCheck className="w-4 h-4 text-blue-400" />
                  <span>View Creator Profile</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Free Video Preview Modal */}
      {previewVideoUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full overflow-hidden shadow-2xl space-y-4 p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-600" /> Free Lesson Preview
              </h4>
              <button
                type="button"
                onClick={() => setPreviewVideoUrl(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 font-bold rounded-xl hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-slate-900 rounded-xl overflow-hidden">
              <iframe
                src={previewVideoUrl}
                title="Lesson Preview"
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
