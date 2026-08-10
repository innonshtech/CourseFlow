"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Video,
  BookOpen,
  Plus,
  ArrowRight,
  Search,
  Clock,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Course } from "@/types/course";
import { courseClientService } from "@/services/course";
import { Button } from "@/components/ui/Button";

export default function CreatorLessonsDashboardPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setIsLoading(true);
    courseClientService
      .getCourses({ limit: 100 })
      .then((res) => {
        if (res.data?.courses) {
          setCourses(res.data.courses);
          if (res.data.courses.length > 0) {
            setSelectedCourseId(res.data.courses[0].id);
          }
        }
      })
      .catch(() => {
        toast.error("Failed to load creator courses");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredCourses = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
  );

  const selectedCourse = courses.find((c) => c.id === selectedCourseId);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="pb-6 border-b border-slate-200 space-y-1">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <Video className="w-8 h-8 text-blue-600" /> Lessons
        </h1>
        <p className="text-sm text-slate-600 font-medium">
          Organize video modules, attach PDF notes, and manage curriculum for your courses.
        </p>
      </div>

      {isLoading ? (
        <div className="py-24 text-center text-slate-400 flex flex-col items-center space-y-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-base font-semibold text-slate-600">Loading your courses...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="py-16 bg-white rounded-2xl border border-slate-200 p-8 text-center flex flex-col items-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-slate-900">No Courses Created Yet</h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              You need to create at least one course before adding and managing lessons.
            </p>
          </div>
          <Link href="/creator/courses/new">
            <Button size="md">
              <Plus className="w-5 h-5 mr-2" /> Create Course
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Selector Column */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[22px] font-semibold text-slate-900">
                  Select Course
                </h2>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full border border-slate-200">
                  {courses.length} Total
                </span>
              </div>

              {/* Search Course */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter courses..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>

              {/* Course List */}
              <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
                {filteredCourses.map((course) => {
                  const isSelected = course.id === selectedCourseId;
                  return (
                    <button
                      key={course.id}
                      onClick={() => setSelectedCourseId(course.id)}
                      className={`w-full text-left p-4 rounded-xl transition-all ${
                        isSelected
                          ? "bg-blue-50/90 border-2 border-blue-600 shadow-md shadow-blue-500/10"
                          : "bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50/70"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className={`text-base font-semibold line-clamp-1 ${isSelected ? "text-blue-950 font-bold" : "text-slate-900"}`}>
                          {course.title}
                        </h3>
                        {isSelected ? (
                          <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-600 text-white rounded-full flex-shrink-0 flex items-center gap-1 shadow-xs">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Selected
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 text-xs font-bold bg-slate-100 text-slate-700 rounded-full flex-shrink-0 border border-slate-200">
                            {course.totalLessons} lessons
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-600 mt-2 font-medium">
                        {isSelected && (
                          <>
                            <span className="font-bold text-blue-700">{course.totalLessons} lessons</span>
                            <span>•</span>
                          </>
                        )}
                        <span className="capitalize text-slate-700">{course.level.toLowerCase()}</span>
                        <span>•</span>
                        <span className={course.isPublished ? "text-emerald-700 font-bold" : "text-amber-700 font-bold"}>
                          {course.isPublished ? "Published" : "Draft"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Course Details & Lessons Navigation */}
          <div className="lg:col-span-2 space-y-6">
            {selectedCourse ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
                  <div className="space-y-1">
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700 rounded-full border border-blue-200">
                      Selected Course
                    </span>
                    <h2 className="text-[22px] font-semibold text-slate-900 mt-2">{selectedCourse.title}</h2>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {selectedCourse.description}
                    </p>
                  </div>

                  <Link href={`/creator/courses/${selectedCourse.id}/lessons/new`}>
                    <Button size="md" className="bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs">
                      <Plus className="w-4 h-4 mr-1.5" /> Add Lesson
                    </Button>
                  </Link>
                </div>

                {/* Course Lessons Summary Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-xs uppercase font-bold tracking-wider block">
                      Total Lessons
                    </span>
                    <span className="text-3xl font-bold text-slate-900 block">
                      {selectedCourse.totalLessons}
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-xs uppercase font-bold tracking-wider block">
                      Total Duration
                    </span>
                    <span className="text-3xl font-bold text-slate-900 block flex items-center gap-1.5">
                      <Clock className="w-6 h-6 text-slate-400" />
                      {selectedCourse.duration || "0 mins"}
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-xs uppercase font-bold tracking-wider block">
                      Course Status
                    </span>
                    <span className={`text-sm font-bold mt-2 inline-block px-3 py-1 rounded-full border ${
                      selectedCourse.isPublished ? "bg-emerald-100 text-emerald-800 border-emerald-200" : "bg-amber-100 text-amber-800 border-amber-200"
                    }`}>
                      {selectedCourse.isPublished ? "Published" : "Draft"}
                    </span>
                  </div>
                </div>

                {/* Open Manager CTA Box */}
                <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white flex flex-col sm:flex-row items-center justify-between gap-5 border border-blue-500/30 shadow-md">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">Open Full Lessons Manager</h3>
                    <p className="text-sm text-blue-100">
                      Reorder lessons, view details, upload video modules, and attach PDF notes.
                    </p>
                  </div>
                  <Link href={`/creator/courses/${selectedCourse.id}/lessons`}>
                    <Button variant="secondary" size="md" className="whitespace-nowrap bg-white text-blue-700 font-bold hover:bg-blue-50">
                      <span>Open Manager</span> <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-base font-medium">
                Select a course from the list to view and manage its lessons.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
