"use client";

import React, { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  UserCheck,
  BookOpen,
  ArrowLeft,
  Loader2,
  Star,
  Globe,
} from "lucide-react";
import { CreatorProfile } from "@/types/creator";
import { Course } from "@/types/course";
import { creatorClientService } from "@/services/creator";
import { courseClientService } from "@/services/course";
import { CourseCard } from "@/components/discovery/CourseCard";
import { usePageTitle } from "@/context/PageTitleContext";

interface StudentCreatorProfilePageProps {
  params: Promise<{ id: string }>;
}

export default function StudentCreatorProfilePage({ params }: StudentCreatorProfilePageProps) {
  const { id } = use(params);

  const [creator, setCreator] = useState<CreatorProfile | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isCreatorLoading, setIsCreatorLoading] = useState(true);
  const [isCoursesLoading, setIsCoursesLoading] = useState(true);

  usePageTitle(creator?.displayName || creator?.name || null);

  useEffect(() => {
    setIsCreatorLoading(true);
    creatorClientService
      .getCreatorById(id)
      .then((res) => {
        if (res.data) setCreator(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch creator profile", err);
      })
      .finally(() => {
        setIsCreatorLoading(false);
      });
  }, [id]);

  useEffect(() => {
    setIsCoursesLoading(true);
    courseClientService
      .getPublishedCourses({ creatorId: id, limit: 50 })
      .then((res) => {
        if (res.data?.courses) setCourses(res.data.courses);
      })
      .catch((err) => {
        console.error("Failed to fetch creator courses", err);
      })
      .finally(() => {
        setIsCoursesLoading(false);
      });
  }, [id]);

  if (isCreatorLoading) {
    return (
      <div className="py-24 text-center space-y-3">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
        <p className="text-xs font-semibold text-slate-500">Loading creator profile...</p>
      </div>
    );
  }

  if (!creator) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-4">
        <UserCheck className="w-12 h-12 text-slate-300 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Creator Not Found</h2>
        <p className="text-xs text-slate-500">The instructor you requested does not exist or is unavailable.</p>
        <Link
          href="/student/creators"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-xs hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Creators Directory
        </Link>
      </div>
    );
  }

  // Aggregated rating from creator's published courses
  const averageRatingScore =
    courses.length > 0
      ? (courses.reduce((acc, c) => acc + (c.averageRating || 0), 0) / courses.length).toFixed(1)
      : "New";

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">
      {/* Navigation Breadcrumb */}
      <div>
        <Link
          href="/student/creators"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Creators Directory</span>
        </Link>
      </div>

      {/* Creator Profile Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-2xs space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-600 font-extrabold text-2xl flex items-center justify-center overflow-hidden relative shrink-0 border-2 border-blue-200 shadow-sm">
              {creator.profileImage ? (
                <Image
                  src={creator.profileImage}
                  alt={creator.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                creator.name.charAt(0)
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {creator.displayName || creator.name}
                </h1>
                <span className="px-2.5 py-0.5 text-[11px] font-bold bg-blue-50 text-blue-700 rounded-full flex items-center gap-1 border border-blue-100">
                  <UserCheck className="w-3.5 h-3.5 text-blue-600" /> Verified Instructor
                </span>
              </div>
            </div>
          </div>

          {/* Stat Chips */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex-1 md:flex-none px-4 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-0.5">
              <div className="flex items-center justify-center gap-1 text-xs font-bold text-slate-800">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span>{creator.publishedCoursesCount}</span>
              </div>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                Courses
              </span>
            </div>

            <div className="flex-1 md:flex-none px-4 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-0.5">
              <div className="flex items-center justify-center gap-1 text-xs font-bold text-slate-800">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>{averageRatingScore}</span>
              </div>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                Rating
              </span>
            </div>
          </div>
        </div>

        {/* Bio / Description */}
        {(creator.bio || creator.creatorDescription) && (
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">About Instructor</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
              {creator.bio || creator.creatorDescription}
            </p>
          </div>
        )}

        {/* Social Links */}
        {(creator.website || creator.youtube || creator.linkedin || creator.instagram) && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
            {creator.website && (
              <a href={creator.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                <Globe className="w-3.5 h-3.5" /> Website
              </a>
            )}
            {creator.youtube && (
              <a href={creator.youtube} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-red-600 hover:underline">
                <Globe className="w-3.5 h-3.5" /> YouTube
              </a>
            )}
            {creator.linkedin && (
              <a href={creator.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-700 hover:underline">
                <Globe className="w-3.5 h-3.5" /> LinkedIn
              </a>
            )}
            {creator.instagram && (
              <a href={creator.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-pink-600 hover:underline">
                <Globe className="w-3.5 h-3.5" /> Instagram
              </a>
            )}
          </div>
        )}
      </div>

      {/* Instructor Courses Section */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" /> Courses by {creator.displayName || creator.name}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Browse published masterclasses and interactive learning tracks
          </p>
        </div>

        {isCoursesLoading ? (
          <div className="py-20 text-center space-y-3">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
            <p className="text-xs font-semibold text-slate-500">Loading instructor courses...</p>
          </div>
        ) : courses.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-2">
            <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">No Published Courses</h3>
            <p className="text-xs text-slate-500">This instructor has not published any active courses yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                href={`/dashboard/courses/${course.id}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
