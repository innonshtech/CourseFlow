"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Video,
  Eye,
  Edit2,
  Clock,
  Globe,
  GlobeLock,
  Sparkles,
  Info,
  ListVideo,
} from "lucide-react";
import { Lesson } from "@/types/lesson";
import { VideoPlayer } from "@/components/learning/VideoPlayer";
import { PdfViewer } from "@/components/learning/PdfViewer";
import { Button } from "@/components/ui/Button";

interface CreatorLessonPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  lessons: Lesson[];
  activeLessonId: string | null;
  onSelectLesson: (lessonId: string) => void;
  courseTitle?: string;
  courseId?: string;
}

export function CreatorLessonPreviewModal({
  isOpen,
  onClose,
  lessons,
  activeLessonId,
  onSelectLesson,
  courseTitle,
  courseId,
}: CreatorLessonPreviewModalProps) {
  const [showSidebar, setShowSidebar] = useState(true);

  // Keyboard shortcut: Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !lessons || lessons.length === 0) return null;

  // Find active lesson (or default to first)
  const currentIndex = lessons.findIndex((l) => l.id === activeLessonId);
  const activeIndex = currentIndex >= 0 ? currentIndex : 0;
  const activeLesson = lessons[activeIndex];

  if (!activeLesson) return null;

  const hasPrevious = activeIndex > 0;
  const hasNext = activeIndex < lessons.length - 1;

  const handlePrevious = () => {
    if (hasPrevious) {
      onSelectLesson(lessons[activeIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      onSelectLesson(lessons[activeIndex + 1].id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl w-full max-w-6xl max-h-[94vh] flex flex-col overflow-hidden text-slate-100 animate-in zoom-in-95 duration-200">
        
        {/* ── Top Header Bar ────────────────────────────────────────────── */}
        <div className="px-5 py-4 bg-slate-950 border-b border-slate-800/80 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {/* Creator Preview Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-extrabold tracking-wide uppercase shrink-0">
              <Eye className="w-3.5 h-3.5" />
              <span>Creator Preview</span>
            </div>

            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-white truncate">
                {activeLesson.title}
              </h2>
              {courseTitle && (
                <p className="text-xs text-slate-400 truncate hidden sm:block">
                  Course: <span className="text-slate-300 font-medium">{courseTitle}</span>
                </p>
              )}
            </div>
          </div>

          {/* Top Actions: Toggle Playlist, Edit Lesson, Close */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowSidebar(!showSidebar)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors text-xs font-semibold flex items-center gap-1.5"
              title={showSidebar ? "Hide Lesson List" : "Show Lesson List"}
            >
              <ListVideo className="w-4.5 h-4.5" />
              <span className="hidden md:inline">{showSidebar ? "Hide List" : "Lesson List"}</span>
            </button>

            {courseId && (
              <Link
                href={`/creator/courses/${courseId}/lessons/${activeLesson.id}/edit`}
                className="h-9 px-3 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/30 transition-colors text-xs font-bold flex items-center gap-1.5"
                title="Edit this lesson"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Edit Lesson</span>
              </Link>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ── Creator Preview Info Notice Banner ──────────────────────── */}
        <div className="px-5 py-2.5 bg-amber-500/10 border-b border-amber-500/20 text-xs text-amber-200 flex items-center gap-2 shrink-0">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Preview Mode:</strong> You are watching as the course creator. Progress, watch history, certificates, and analytics are <strong>not</strong> recorded for creator previews.
          </span>
        </div>

        {/* ── Main Content Area: Player & Lesson Sidebar ───────────────── */}
        <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row min-h-0">
          
          {/* Left Column: Video Player & PDF Notes */}
          <div className="flex-1 p-4 sm:p-6 space-y-6 overflow-y-auto">
            {/* Video Player */}
            <div className="space-y-3">
              <VideoPlayer
                videoUrl={activeLesson.videoUrl}
                title={activeLesson.title}
              />

              {/* Prev / Next Navigation Controls Bar */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevious}
                  disabled={!hasPrevious}
                  className="bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white disabled:opacity-30 text-xs font-bold"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" /> Previous Lesson
                </Button>

                <span className="text-xs text-slate-400 font-semibold">
                  Lesson {activeIndex + 1} of {lessons.length}
                </span>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNext}
                  disabled={!hasNext}
                  className="bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white disabled:opacity-30 text-xs font-bold"
                >
                  Next Lesson <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>

            {/* Lesson Details Card */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    {activeLesson.title}
                  </h3>
                  {activeLesson.duration ? (
                    <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5" /> Duration: {activeLesson.duration} minutes
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  {activeLesson.isPublished ? (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                      <Globe className="w-3 h-3" /> Published
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                      <GlobeLock className="w-3 h-3" /> Draft
                    </span>
                  )}

                  {activeLesson.isPreview && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Free Preview
                    </span>
                  )}
                </div>
              </div>

              {activeLesson.description && (
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {activeLesson.description}
                </p>
              )}
            </div>

            {/* PDF Notes Section */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Lesson Notes &amp; Resources
              </h3>
              <PdfViewer
                pdfUrl={activeLesson.pdfUrl}
                lessonTitle={activeLesson.title}
              />
            </div>
          </div>

          {/* Right Column: Lessons Playlist Sidebar */}
          {showSidebar && (
            <div className="w-full lg:w-80 bg-slate-950/90 border-t lg:border-t-0 lg:border-l border-slate-800 p-4 space-y-3 shrink-0 overflow-y-auto">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <Video className="w-4 h-4 text-blue-400" /> Curriculum ({lessons.length})
                </h3>
                <span className="text-[11px] font-bold text-slate-400 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">
                  {activeIndex + 1}/{lessons.length}
                </span>
              </div>

              <div className="space-y-2">
                {lessons.map((lesson, idx) => {
                  const isActive = lesson.id === activeLesson.id;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onSelectLesson(lesson.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all border text-xs flex items-start gap-3 ${
                        isActive
                          ? "bg-blue-600/20 border-blue-500/60 text-white shadow-sm"
                          : "bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/80 hover:text-white"
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-lg font-bold flex items-center justify-center shrink-0 text-[11px] ${
                        isActive ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-400"
                      }`}>
                        #{idx + 1}
                      </span>

                      <div className="min-w-0 flex-1 space-y-1">
                        <p className={`font-semibold line-clamp-2 ${isActive ? "text-white font-bold" : "text-slate-200"}`}>
                          {lesson.title}
                        </p>

                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium">
                          {lesson.duration ? <span>{lesson.duration}m</span> : null}
                          <span>•</span>
                          <span className={lesson.isPublished ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                            {lesson.isPublished ? "Published" : "Draft"}
                          </span>
                          {lesson.pdfUrl ? (
                            <>
                              <span>•</span>
                              <span className="text-purple-400 font-bold">PDF Notes</span>
                            </>
                          ) : null}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
