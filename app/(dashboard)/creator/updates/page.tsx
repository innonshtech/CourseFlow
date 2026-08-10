"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Megaphone,
  BookOpen,
  ChevronRight,
  Loader2,
  Sparkles,
  Search,
  ArrowLeft,
  Users,
} from "lucide-react";
import { Course } from "@/types/course";
import { courseClientService } from "@/services/course";
import { CourseCommunity } from "@/components/community/CourseCommunity";
import { usePageTitle } from "@/context/PageTitleContext";
import { toast } from "sonner";

export default function CreatorUpdatesPage() {
  usePageTitle("Course Updates & Announcements");

  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchCreatorCourses = async () => {
      setIsLoading(true);
      try {
        const res = await courseClientService.getCreatorCourses({ limit: 100 });
        if (res.data?.courses) {
          setCourses(res.data.courses);
          if (res.data.courses.length > 0) {
            setSelectedCourse(res.data.courses[0]);
          }
        }
      } catch {
        toast.error("Failed to load your courses");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCreatorCourses();
  }, []);

  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="py-20 text-center space-y-3 bg-white rounded-3xl border border-slate-200 p-8 shadow-xs">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
        <p className="text-xs font-semibold text-slate-500">Loading course updates manager...</p>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-4 shadow-sm my-12">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto shadow-2xs">
          <BookOpen className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-extrabold text-slate-900">No Created Courses</h3>
          <p className="text-xs text-slate-500">
            Create your first course to publish announcements and updates to enrolled students.
          </p>
        </div>
        <Link
          href="/creator/courses/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all"
        >
          <Sparkles className="w-4 h-4" /> Create Course Now
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* Page Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Course Updates & Announcements</h1>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Publish announcements and updates directly to enrolled students course-by-course.
            </p>
          </div>
        </div>

        {/* Course Dropdown Selector on Header */}
        <div className="w-full md:w-72 shrink-0">
          <select
            value={selectedCourse?.id || ""}
            onChange={(e) => {
              const found = courses.find((c) => c.id === e.target.value);
              if (found) setSelectedCourse(found);
            }}
            className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-2xl font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-2xs cursor-pointer"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Left Course Selection Sidebar / Right Community Feed Manager */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Course Selector List (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
          <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-slate-100">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">Select Course</h2>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
              {courses.length} {courses.length === 1 ? "Course" : "Courses"}
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
            />
          </div>

          <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
            {filteredCourses.map((c) => {
              const isSelected = selectedCourse?.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCourse(c)}
                  className={`w-full text-left p-3 rounded-2xl transition-all border flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-amber-50/80 border-amber-300 shadow-2xs"
                      : "bg-slate-50/50 hover:bg-slate-100 border-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-200 relative overflow-hidden shrink-0 border border-slate-300">
                      {c.thumbnailUrl ? (
                        <Image
                          src={c.thumbnailUrl}
                          alt={c.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="w-full h-full bg-amber-500 flex items-center justify-center text-white text-xs font-bold">
                          {c.title.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h4
                        className={`text-xs font-bold truncate ${
                          isSelected ? "text-amber-950 font-extrabold" : "text-slate-900"
                        }`}
                      >
                        {c.title}
                      </h4>
                      <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1 mt-0.5">
                        <Users className="w-3 h-3 text-slate-400" /> {c.totalStudents || 0} Students
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? "text-amber-600 translate-x-0.5" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Manage Updates for Selected Course (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {selectedCourse ? (
            <CourseCommunity
              courseId={selectedCourse.id}
              isCreator={true}
            />
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500 text-xs">
              Select a course on the left to manage its announcements and updates.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
