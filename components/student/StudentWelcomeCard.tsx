"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Search, ArrowRight, BookOpen } from "lucide-react";

interface StudentWelcomeCardProps {
  studentName?: string;
  enrolledCount?: number;
}

export function StudentWelcomeCard({ studentName = "Learner", enrolledCount = 0 }: StudentWelcomeCardProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/dashboard/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-6 sm:p-8 md:p-10 shadow-xl shadow-blue-500/15 border border-blue-500/30">
      <div className="relative z-10 max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold border border-white/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Student Workspace Active</span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
          Welcome back, {studentName}!
        </h1>

        <p className="text-blue-100 text-xs sm:text-sm md:text-base max-w-xl leading-relaxed">
          {enrolledCount > 0
            ? `You have ${enrolledCount} course${enrolledCount > 1 ? "s" : ""} in your learning queue. Keep building skills today!`
            : "Explore our expert-led courses across development, design, marketing, and business."}
        </p>

        {/* Quick Search */}
        <form onSubmit={handleSearch} className="pt-2 flex max-w-lg">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search courses, skills, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-xs md:text-sm bg-white text-slate-900 rounded-l-2xl placeholder:text-slate-400 focus:outline-none shadow-md border-y border-l border-slate-200"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs md:text-sm rounded-r-2xl transition-colors shadow-md flex items-center gap-1.5 shrink-0"
          >
            Search <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
