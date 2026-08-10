"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Star,
  Clock,
  BookOpen,
  Globe,
  Award,
  Eye,
  CheckCircle2,
  Lock,
  Play,
  FileText,
  ShoppingBag,
  ShieldCheck,
  Loader2,
  UserCheck,
} from "lucide-react";
import { Course } from "@/types/course";
import { Lesson } from "@/types/lesson";
import { courseClientService } from "@/services/course";
import { paymentClientService } from "@/services/payment";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/utils/currency";
import { LessonDetailModal } from "@/components/lesson/LessonDetailModal";
import { Button } from "@/components/ui/Button";
import { ReviewList } from "@/components/review/ReviewList";
import { CourseCommunity } from "@/components/community/CourseCommunity";
import { MessageSquare } from "lucide-react";

interface ExtendedCourseDetails extends Course {
  lessons?: Lesson[];
  reviews?: Array<{
    id: string;
    rating: number;
    comment: string | null;
    createdAt: string | Date;
    user: { id: string; name: string; profileImage: string | null };
  }>;
}

import { usePageTitle } from "@/context/PageTitleContext";

export default function StudentCourseDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [course, setCourse] = useState<ExtendedCourseDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  // Free Preview Modal state
  const [selectedPreviewLesson, setSelectedPreviewLesson] = useState<Lesson | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Enroll UI State
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "community" | "reviews">("overview");

  usePageTitle(course?.title || null);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;
    setIsLoading(true);

    Promise.all([
      courseClientService.getCourseById(id),
      paymentClientService.getStudentEnrollments().catch(() => null),
    ])
      .then(([courseRes, enrollmentsRes]) => {
        if (!isMounted) return;
        const fetchedCourse = ((courseRes.data as any)?.course || courseRes.data) as unknown as ExtendedCourseDetails;
        if (fetchedCourse && (fetchedCourse.id || fetchedCourse.title)) {
          setCourse(fetchedCourse);

          let enrolledStatus = Boolean(fetchedCourse.isEnrolled);
          if (!enrolledStatus && enrollmentsRes?.data?.items) {
            enrolledStatus = enrollmentsRes.data.items.some((item) => item.course.id === id);
          }
          setIsEnrolled(enrolledStatus);
        }
      })
      .catch(() => {
        if (isMounted) {
          toast.error("Course not found or not published");
          router.push("/dashboard/courses");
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
  }, [id, router]);

  const { addToCart, isInCart } = useCart();

  const handleEnrollClick = async () => {
    if (!course) return;
    setIsEnrolling(true);
    try {
      if (isInCart(course.id)) {
        router.push("/dashboard/cart");
      } else {
        const success = await addToCart(course.id);
        if (success) {
          router.push("/dashboard/cart");
        }
      }
    } finally {
      setIsEnrolling(false);
    }
  };

  const handleLessonClick = (lesson: Lesson) => {
    if (isEnrolled) {
      // Enrolled student -> navigate to player to watch video or view/download PDF
      router.push(`/dashboard/courses/${course?.id}/learn?lessonId=${lesson.id}`);
    } else if (lesson.isPreview) {
      // Free preview lesson -> open preview modal
      setSelectedPreviewLesson(lesson);
      setShowPreviewModal(true);
    } else {
      // Paid lesson for non-enrolled student -> prompt enrollment, NEVER redirect to /login
      toast.info("Enroll in this course to access paid lessons and notes.");
    }
  };

  if (isLoading) {
    return (
      <div className="py-24 text-center text-slate-400 flex flex-col items-center">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
        <p className="text-sm font-semibold text-slate-600">Loading course details...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
          <BookOpen className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Course Not Found</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          The requested course could not be located. It may have been unpublished or removed.
        </p>
        <div className="pt-2">
          <Button variant="outline" size="sm" onClick={() => router.push("/dashboard/courses")}>
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Catalog
          </Button>
        </div>
      </div>
    );
  }

  const isFree = course.price === 0;
  const hasDiscount =
    course.discountPrice !== null &&
    course.discountPrice !== undefined &&
    course.discountPrice < course.price;
  const currentPrice = hasDiscount ? course.discountPrice : course.price;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Back Button */}
      <div>
        <button
          type="button"
          onClick={() => router.push("/dashboard/courses")}
          className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Catalog
        </button>
      </div>

      {/* ── Header Hero Card ───────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 cols: Titles & Highlights */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {course.category && (
              <span className="px-3 py-1 font-bold text-xs bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                {course.category.name}
              </span>
            )}
            <span className="px-3 py-1 font-bold text-xs bg-slate-100 text-slate-700 rounded-full capitalize border border-slate-200">
              {course.level.toLowerCase()} Level
            </span>
            {course.isFreePreview && (
              <span className="px-3 py-1 font-bold text-xs bg-purple-100 text-purple-700 rounded-full flex items-center gap-1 border border-purple-200">
                <Eye className="w-3.5 h-3.5" /> Free Preview Lessons Available
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            {course.title}
          </h1>

          <p className="text-slate-600 text-base leading-relaxed line-clamp-3">
            {course.description}
          </p>

          {/* Rating & Creator Bar */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-medium">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-base">{course.averageRating > 0 ? course.averageRating.toFixed(1) : "New"}</span>
              <span className="text-slate-400 font-normal">
                ({course.reviews?.length || course.totalStudents} ratings)
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <span className="text-slate-400">Created by</span>
              <span className="font-bold text-slate-900">
                {course.creator?.name || "Verified Instructor"}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-500">
              <Globe className="w-4 h-4" />
              <span>{course.language}</span>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Purchasing Box / Thumbnail Preview */}
        <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 shadow-sm border border-slate-200">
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
              <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-700 flex flex-col items-center justify-center p-4 text-white text-center">
                <BookOpen className="w-10 h-10 mb-2 opacity-80" />
                <span className="text-base font-bold opacity-90 line-clamp-1">{course.title}</span>
              </div>
            )}
          </div>

          {/* Pricing Row */}
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-slate-500 uppercase font-bold tracking-wider block">
                Course Price
              </span>
              {isFree ? (
                <span className="text-2xl font-extrabold text-emerald-600">FREE</span>
              ) : (
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-3xl font-extrabold text-slate-900">{formatPrice(currentPrice)}</span>
                  {hasDiscount && (
                    <span className="text-base text-slate-400 line-through">{formatPrice(course.price)}</span>
                  )}
                </div>
              )}
            </div>

            <div className="text-right text-xs text-slate-600 font-medium">
              <span className="block font-bold text-slate-800">{course.totalLessons} lessons</span>
              <span className="block">{course.duration} total time</span>
            </div>
          </div>

          {/* Action Button & Wishlist Row */}
          <div className="flex items-center gap-3">
            {isEnrolled ? (
              <Link href={`/dashboard/courses/${course.id}/learn`} className="flex-1">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 shadow-xs">
                  <Play className="w-5 h-5 fill-white" /> Continue Learning
                </Button>
              </Link>
            ) : (
              <Button
                onClick={handleEnrollClick}
                disabled={isEnrolling}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 rounded-xl shadow-md flex items-center justify-center gap-2"
              >
                {isEnrolling ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" /> {isFree ? "Enroll for Free" : "Enroll Now"}
                  </>
                )}
              </Button>
            )}

            <WishlistButton courseId={course.id} variant="button" size="lg" className="h-12" />
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Full lifetime access on desktop and mobile</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>Certificate of completion included</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content Tabs ────────────────────────────────────────────── */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "overview"
              ? "bg-blue-600 text-white shadow-2xs"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" /> Overview
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("community")}
          className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "community"
              ? "bg-purple-600 text-white shadow-2xs"
              : "bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" /> Updates ⭐
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "reviews"
              ? "bg-indigo-600 text-white shadow-2xs"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Star className="w-3.5 h-3.5" /> Reviews
        </button>
      </div>

      {activeTab === "community" ? (
        <CourseCommunity courseId={course.id} isEnrolled={isEnrolled} />
      ) : activeTab === "reviews" ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-6">
          <ReviewList courseId={course.id} isEnrolled={isEnrolled} />
        </div>
      ) : (
        /* Details Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 8 cols: Course Description & Curriculum */}
        <div className="lg:col-span-8 space-y-8">
          {/* Detailed Overview */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-3">
              About This Course
            </h2>
            <div className="prose prose-slate max-w-none text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {course.description}
            </div>
          </div>

          {/* Curriculum / Lesson List */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Course Curriculum</h2>
                <p className="text-sm text-slate-500 mt-0.5 font-medium">
                  {course.lessons?.length || 0} published modules
                </p>
              </div>
            </div>

            {!course.lessons || course.lessons.length === 0 ? (
              <div className="py-8 text-center text-slate-500 text-sm">
                No lessons available yet for this course.
              </div>
            ) : (
              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 overflow-hidden">
                {course.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    onClick={() => handleLessonClick(lesson)}
                    className="p-4 flex items-center justify-between gap-4 transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 border ${
                          lesson.isPreview
                            ? "bg-purple-100 text-purple-700 border-purple-200"
                            : isEnrolled
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : "bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                      >
                        {lesson.order}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-semibold text-slate-900 truncate">
                            {lesson.title}
                          </span>
                          {lesson.isPreview && (
                            <span className="px-2.5 py-0.5 text-xs font-bold bg-purple-100 text-purple-700 rounded-full flex items-center gap-1 border border-purple-200">
                              <Eye className="w-3.5 h-3.5" /> Free Preview
                            </span>
                          )}
                          {lesson.pdfUrl && (
                            <span className="px-2 py-0.5 text-xs font-semibold bg-red-50 text-red-700 rounded flex items-center gap-1 border border-red-100">
                              <FileText className="w-3.5 h-3.5" /> Notes
                            </span>
                          )}
                        </div>
                        {lesson.description && (
                          <p className="text-xs text-slate-500 truncate mt-0.5 max-w-lg font-normal">
                            {lesson.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-sm">
                      {lesson.duration && (
                        <span className="text-slate-500 font-medium">{lesson.duration}m</span>
                      )}
                      {isEnrolled ? (
                        <button
                          type="button"
                          className="px-3.5 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors flex items-center gap-1 border border-emerald-200"
                        >
                          <Play className="w-3.5 h-3.5 fill-emerald-700" /> Watch
                        </button>
                      ) : lesson.isPreview ? (
                        <button
                          type="button"
                          className="px-3.5 py-1.5 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors flex items-center gap-1 border border-purple-200"
                        >
                          <Play className="w-3.5 h-3.5 fill-purple-700" /> Preview
                        </button>
                      ) : (
                        <Lock className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reviews Section */}
          <ReviewList courseId={course.id} isEnrolled={isEnrolled} />
        </div>

        {/* Right 4 cols: Instructor Sidebar Card */}
        <div className="lg:col-span-4 space-y-6">
          {course.creator && (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-2">
                Instructor Profile
              </h3>

              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 font-bold text-xl flex items-center justify-center overflow-hidden relative shrink-0 border border-blue-200 shadow-2xs">
                  {course.creator.profileImage ? (
                    <Image
                      src={course.creator.profileImage}
                      alt={course.creator.displayName || course.creator.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    (course.creator.displayName || course.creator.name).charAt(0)
                  )}
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    {course.creator.displayName || course.creator.name}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">Course Creator & Educator</p>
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

              {(course.creator.bio || course.creator.creatorDescription) && (
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-3 rounded-xl border border-slate-200">
                  {course.creator.bio || course.creator.creatorDescription}
                </p>
              )}

              <div className="pt-2">
                <Link
                  href={`/student/creators/${course.creator.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs rounded-xl transition-colors shadow-2xs"
                >
                  <UserCheck className="w-4 h-4 text-blue-400" />
                  <span>View Creator Profile</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
      )}

      {/* Free Preview Video Modal */}
      <LessonDetailModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        lesson={selectedPreviewLesson}
      />
    </div>
  );
}
