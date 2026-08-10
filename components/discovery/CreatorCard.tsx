"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, UserCheck, ArrowRight, Star, Users } from "lucide-react";
import { CreatorProfile } from "@/types/creator";

interface CreatorCardProps {
  creator: CreatorProfile;
  href?: string;
}

export function CreatorCard({ creator, href }: CreatorCardProps) {
  const targetHref = href || `/student/creators/${creator.id}`;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-400 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        {/* Profile Image & Creator Name */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold text-lg flex items-center justify-center overflow-hidden relative shrink-0 border border-blue-200 shadow-2xs">
            {creator.profileImage ? (
              <Image
                src={creator.profileImage}
                alt={creator.displayName || creator.name}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              (creator.displayName || creator.name).charAt(0)
            )}
          </div>

          <div className="min-w-0">
            <h3 className="text-base font-bold text-slate-900 truncate">
              {creator.displayName || creator.name}
            </h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600">
              <UserCheck className="w-3.5 h-3.5 text-blue-500" />
              Verified Instructor
            </span>
          </div>
        </div>

        {/* Short Bio */}
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed min-h-[2.25rem]">
          {creator.bio || creator.creatorDescription || "Expert instructor delivering top-quality courses."}
        </p>

        {/* Creator Stats */}
        <div className="grid grid-cols-2 gap-2 pt-1 text-center text-[11px] font-semibold">
          <div className="bg-slate-50 py-1.5 px-2 rounded-lg border border-slate-100">
            <div className="flex items-center justify-center gap-1 text-blue-600 font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{creator.publishedCoursesCount}</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">Courses</span>
          </div>

          <div className="bg-slate-50 py-1.5 px-2 rounded-lg border border-slate-100">
            <div className="flex items-center justify-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{creator.rating ? creator.rating.toFixed(1) : "New"}</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium block">Rating</span>
          </div>
        </div>
      </div>

      {/* View Profile Button */}
      <div className="pt-3 border-t border-slate-100">
        <Link
          href={targetHref}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-2xs"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
