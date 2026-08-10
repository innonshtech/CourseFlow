"use client";

import React from "react";
import { X, Clock, Eye, Globe, FileText, Video, ExternalLink, Download } from "lucide-react";
import { Lesson } from "@/types/lesson";
import { VideoPreview } from "@/components/lesson/VideoPreview";
import { Button } from "@/components/ui/Button";
import { getPdfDownloadUrl, sanitizeDownloadFilename } from "@/utils/pdf";

interface LessonDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: Lesson | null;
}

export function LessonDetailModal({ isOpen, onClose, lesson }: LessonDetailModalProps) {
  if (!isOpen || !lesson) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 text-[11px] font-bold bg-blue-100 text-blue-700 rounded-full">
                Lesson #{lesson.order}
              </span>
              {lesson.isPublished ? (
                <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-emerald-100 text-emerald-700 rounded-full flex items-center gap-1">
                  <Globe className="w-3 h-3" /> Published
                </span>
              ) : (
                <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-amber-100 text-amber-700 rounded-full">
                  Draft
                </span>
              )}
              {lesson.isPreview && (
                <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-purple-100 text-purple-700 rounded-full flex items-center gap-1">
                  <Eye className="w-3 h-3" /> Free Preview
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-slate-900">{lesson.title}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5 text-blue-600" /> Video Player
          </h3>
          <VideoPreview videoUrl={lesson.videoUrl} title={lesson.title} />
        </div>

        {/* Lesson Metadata */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Duration</span>
            <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {lesson.duration ? `${lesson.duration} minutes` : "Not specified"}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Order Position</span>
            <span className="font-semibold text-slate-800 mt-0.5 block">Position #{lesson.order}</span>
          </div>

          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-semibold">Free Preview</span>
            <span className="font-semibold text-slate-800 mt-0.5 block">
              {lesson.isPreview ? "Yes (Public)" : "No (Enrolled only)"}
            </span>
          </div>
        </div>

        {/* Description */}
        {lesson.description && (
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Description
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed bg-white p-3.5 border border-slate-200 rounded-xl">
              {lesson.description}
            </p>
          </div>
        )}

        {/* PDF Notes */}
        {lesson.pdfUrl && (
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-red-500" /> Attached PDF Notes
            </h3>
            <div className="p-4 border border-red-100 bg-red-50/40 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-100 text-red-600 font-bold text-xs flex items-center justify-center">
                  PDF
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Lesson_Notes_Attachment.pdf</p>
                  <p className="text-[11px] text-slate-500">PDF Document</p>
                </div>
              </div>

              <a
                href={getPdfDownloadUrl(lesson.pdfUrl, sanitizeDownloadFilename(lesson.title))}
                download={sanitizeDownloadFilename(lesson.title)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-100/80 hover:bg-red-200 rounded-lg transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </a>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="flex justify-end pt-4 border-t border-slate-100">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
