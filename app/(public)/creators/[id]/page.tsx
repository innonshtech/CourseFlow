"use client";

import React, { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { UserCheck, BookOpen, Star, Globe, Share2, Loader2, AlertCircle } from "lucide-react";
import { CreatorProfile } from "@/types/creator";
import { creatorClientService } from "@/services/creator";
import { courseClientService } from "@/services/course";
import { Course } from "@/types/course";
import { CourseCard } from "@/components/discovery/CourseCard";

export default function PublicCreatorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const creatorId = resolvedParams.id;

  const [creator, setCreator] = useState<CreatorProfile | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      creatorClientService.getCreatorById(creatorId),
      courseClientService.getPublishedCourses({ creatorId, limit: 12 }),
    ])
      .then(([creatorRes, coursesRes]) => {
        if (creatorRes.data) setCreator(creatorRes.data);
        if (coursesRes.data?.courses) setCourses(coursesRes.data.courses);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load creator profile");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [creatorId]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto py-24 text-center space-y-3">
        <Loader2 className="w-8 h-8 text-purple-600 animate-spin mx-auto" />
        <p className="text-xs font-semibold text-slate-500">Loading creator profile & published courses...</p>
      </div>
    );
  }

  if (error || !creator) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
        <h3 className="text-base font-bold text-slate-900">Creator Profile Not Found</h3>
        <Link href="/creators" className="inline-block px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl">
          Browse Creators
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Profile Header Hero */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-purple-100 text-purple-700 font-bold text-3xl flex items-center justify-center overflow-hidden relative shrink-0 border-2 border-purple-200 shadow-md">
            {creator.profileImage ? (
              <Image src={creator.profileImage} alt={creator.name} fill className="object-cover" unoptimized />
            ) : (
              creator.name.charAt(0).toUpperCase()
            )}
          </div>

          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {creator.displayName || creator.name}
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-bold bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                <UserCheck className="w-3.5 h-3.5" /> Verified
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              {creator.bio || creator.creatorDescription || "Expert instructor delivering top-quality courses."}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-purple-600" />
                {creator.publishedCoursesCount} Published Courses
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                Top Rated Instructor
              </span>
            </div>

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
        </div>
      </div>

      {/* Published Courses Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-600" /> Published Courses by {creator.name}
          </h2>
        </div>

        {courses.length === 0 ? (
          <div className="py-12 text-center space-y-2 bg-white rounded-2xl border border-slate-200/80 p-8 shadow-2xs">
            <BookOpen className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-xs font-semibold text-slate-600">No published courses right now</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
