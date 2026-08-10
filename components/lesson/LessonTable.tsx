"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Video,
  FileText,
  Clock,
  Eye,
  Globe,
  Edit2,
  Trash2,
  MoveUp,
  MoveDown,
  Search,
  Loader2,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Upload,
  Plus,
} from "lucide-react";
import { Lesson, LessonFilterParams } from "@/types/lesson";
import { Button } from "@/components/ui/Button";

interface LessonTableProps {
  lessons: Lesson[];
  courseId: string;
  isLoading: boolean;
  total: number;
  counts?: {
    all: number;
    published: number;
    draft: number;
  };
  page: number;
  limit: number;
  totalPages: number;
  filterParams: LessonFilterParams;
  onFilterChange: (newParams: Partial<LessonFilterParams>) => void;
  onViewLesson: (lesson: Lesson) => void;
  onTogglePublish: (lesson: Lesson) => void;
  onDeleteLesson: (lesson: Lesson) => void;
  onMoveOrder: (index: number, direction: "up" | "down") => void;
  isReordering?: boolean;
}

export function LessonTable({
  lessons,
  courseId,
  isLoading,
  total,
  counts,
  page,
  limit,
  totalPages,
  filterParams,
  onFilterChange,
  onViewLesson,
  onTogglePublish,
  onDeleteLesson,
  onMoveOrder,
  isReordering = false,
}: LessonTableProps) {
  const [searchInputValue, setSearchInputValue] = useState(filterParams.search || "");
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [openUpward, setOpenUpward] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const allCount = counts?.all ?? total;
  const publishedCount = counts?.published ?? 0;
  const draftCount = counts?.draft ?? 0;

  const handleMenuToggle = (e: React.MouseEvent<HTMLButtonElement>, lessonId: string, index: number) => {
    if (activeMenuId === lessonId) {
      setActiveMenuId(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const isNearEnd = lessons.length > 2 && index >= lessons.length - 2;
    setOpenUpward(spaceBelow < 230 || isNearEnd);
    setActiveMenuId(lessonId);
  };

  // Close actions dropdown on outside click
  useEffect(() => {
    if (!activeMenuId) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [activeMenuId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange({ search: searchInputValue, page: 1 });
  };

  const handleStatusTab = (status: "all" | "published" | "draft") => {
    onFilterChange({ status, page: 1 });
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        {/* Status Tabs */}
        <div className="flex items-center p-1 bg-slate-100/90 rounded-xl text-sm font-semibold">
          <button
            onClick={() => handleStatusTab("all")}
            className={`px-4 py-2 rounded-lg transition-all ${
              (filterParams.status || "all") === "all"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All ({allCount})
          </button>
          <button
            onClick={() => handleStatusTab("published")}
            className={`px-4 py-2 rounded-lg transition-all ${
              filterParams.status === "published"
                ? "bg-white text-emerald-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Published ({publishedCount})
          </button>
          <button
            onClick={() => handleStatusTab("draft")}
            className={`px-4 py-2 rounded-lg transition-all ${
              filterParams.status === "draft"
                ? "bg-white text-amber-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Draft ({draftCount})
          </button>
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search lessons by title..."
            value={searchInputValue}
            onChange={(e) => setSearchInputValue(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-base bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </form>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="py-20 text-center text-slate-400 flex flex-col items-center space-y-3">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            <p className="text-base font-semibold text-slate-600">Loading lesson modules...</p>
          </div>
        ) : lessons.length === 0 ? (
          <div className="py-16 text-center text-slate-400 flex flex-col items-center p-8 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Video className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">No lessons found</h3>
              <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
                {filterParams.search
                  ? `No lessons match "${filterParams.search}". Try adjusting your search.`
                  : "This course doesn't have any lessons yet. Add your first lesson!"}
              </p>
            </div>
            {!filterParams.search && (
              <Link href={`/creator/courses/${courseId}/lessons/new`}>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs">
                  <Plus className="w-4 h-4 mr-1.5" /> Add First Lesson
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
                  <th className="py-4 px-4 w-16 text-center">#</th>
                  <th className="py-4 px-4">Lesson Details</th>
                  <th className="py-4 px-4">Duration</th>
                  <th className="py-4 px-4">Media Attachments</th>
                  <th className="py-4 px-4">Last Updated</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-base text-slate-800 font-medium">
                {lessons.map((lesson, index) => {
                  const hasVideo = !!lesson.videoUrl;
                  const hasPdf = !!lesson.pdfUrl;
                  const formattedDate = new Date(lesson.updatedAt || lesson.createdAt).toLocaleDateString();
                  const isMenuOpen = activeMenuId === lesson.id;

                  return (
                    <tr
                      key={lesson.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      {/* Order & Reorder Controls */}
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 font-bold text-slate-800 flex items-center justify-center text-sm border border-slate-200">
                            {lesson.order}
                          </span>
                          <div className="flex flex-col">
                            <button
                              type="button"
                              onClick={() => onMoveOrder(index, "up")}
                              disabled={index === 0 || isReordering}
                              className="p-0.5 text-slate-400 hover:text-blue-600 disabled:opacity-20 disabled:hover:text-slate-400"
                              title="Move Up"
                            >
                              <MoveUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onMoveOrder(index, "down")}
                              disabled={index === lessons.length - 1 || isReordering}
                              className="p-0.5 text-slate-400 hover:text-blue-600 disabled:opacity-20 disabled:hover:text-slate-400"
                              title="Move Down"
                            >
                              <MoveDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Lesson Details */}
                      <td className="py-4 px-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => onViewLesson(lesson)}
                              className="font-bold text-slate-900 hover:text-blue-600 text-left transition-colors text-base"
                            >
                              {lesson.title}
                            </button>

                            {lesson.isPreview && (
                              <span className="px-2.5 py-0.5 text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 rounded-full flex items-center gap-1">
                                <Eye className="w-3 h-3" /> Free Preview
                              </span>
                            )}
                          </div>

                          {lesson.description && (
                            <p className="text-sm text-slate-500 line-clamp-1 max-w-md font-normal">
                              {lesson.description}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Duration */}
                      <td className="py-4 px-4 text-slate-700 font-medium">
                        <div className="flex items-center gap-1.5 text-sm">
                          <Clock className="w-4 h-4 text-slate-400" />
                          {lesson.duration ? `${lesson.duration} mins` : "-"}
                        </div>
                      </td>

                      {/* Media Indicators */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${
                              hasVideo
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-slate-100 text-slate-400 border-slate-200"
                            }`}
                          >
                            <Video className="w-3.5 h-3.5" />
                            {hasVideo ? "Video Uploaded" : "No Video"}
                          </span>

                          {hasPdf && (
                            <span
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-bold"
                              title="PDF Notes Attached"
                            >
                              <FileText className="w-3.5 h-3.5" /> PDF Attached
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Last Updated */}
                      <td className="py-4 px-4 text-sm text-slate-600">
                        {formattedDate}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() => onTogglePublish(lesson)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full transition-colors border ${
                            lesson.isPublished
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                              : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                          }`}
                          title="Click to toggle status"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          {lesson.isPublished ? "Published" : "Draft"}
                        </button>
                      </td>

                      {/* Single Three-Dot (⋮) Actions Dropdown */}
                      <td className="py-4 px-4 text-right relative">
                        <div className="inline-block text-left">
                          <button
                            type="button"
                            onClick={(e) => handleMenuToggle(e, lesson.id, index)}
                            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 outline-none"
                            title="Lesson Actions"
                          >
                            <MoreVertical className="w-5 h-5" />
                          </button>

                          {isMenuOpen && (
                            <div
                              ref={dropdownRef}
                              className={`absolute right-4 w-52 bg-white rounded-2xl border border-slate-200 shadow-xl z-50 py-2 space-y-1 animate-in fade-in zoom-in-95 duration-150 ${
                                openUpward ? "bottom-full mb-2" : "top-full mt-2"
                              }`}
                            >
                              <Link
                                href={`/creator/courses/${courseId}/lessons/${lesson.id}/edit`}
                                onClick={() => setActiveMenuId(null)}
                                className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                              >
                                <Edit2 className="w-4 h-4 text-blue-600" />
                                <span>Edit Lesson</span>
                              </Link>

                              <Link
                                href={`/creator/courses/${courseId}/lessons/${lesson.id}/edit?focus=video`}
                                onClick={() => setActiveMenuId(null)}
                                className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                              >
                                <Upload className="w-4 h-4 text-emerald-600" />
                                <span>Upload / Replace Video</span>
                              </Link>

                              <Link
                                href={`/creator/courses/${courseId}/lessons/${lesson.id}/edit?focus=pdf`}
                                onClick={() => setActiveMenuId(null)}
                                className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                              >
                                <FileText className="w-4 h-4 text-purple-600" />
                                <span>Upload / Replace PDF</span>
                              </Link>

                              <div className="my-1 border-t border-slate-100" />

                              <button
                                type="button"
                                onClick={() => {
                                  setActiveMenuId(null);
                                  onDeleteLesson(lesson);
                                }}
                                className="w-full flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors text-left"
                              >
                                <Trash2 className="w-4 h-4 text-rose-600" />
                                <span>Delete Lesson</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-200 text-sm font-medium">
            <span className="text-slate-600">
              Showing page <span className="font-bold text-slate-900">{page}</span> of{" "}
              <span className="font-bold text-slate-900">{totalPages}</span> ({total} total lessons)
            </span>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1 || isLoading}
                onClick={() => onFilterChange({ page: page - 1 })}
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages || isLoading}
                onClick={() => onFilterChange({ page: page + 1 })}
              >
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
