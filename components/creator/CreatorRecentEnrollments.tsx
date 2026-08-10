"use client";

import React from "react";
import Image from "next/image";
import { UserCheck, BookOpen, Calendar, CheckCircle2 } from "lucide-react";

interface EnrollmentItem {
  id: string;
  studentName: string;
  studentEmail?: string;
  studentImage: string | null;
  courseTitle: string;
  enrolledAt: Date;
}

interface CreatorRecentEnrollmentsProps {
  enrollments: EnrollmentItem[];
}

export function CreatorRecentEnrollments({ enrollments }: CreatorRecentEnrollmentsProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
              <UserCheck className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Recent Student Enrollments</h3>
          </div>
          <p className="text-xs text-slate-500">Real-time feed of new student registrations</p>
        </div>
        <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full border border-blue-100">
          {enrollments.length} Recent
        </span>
      </div>

      {enrollments.length === 0 ? (
        <div className="py-10 text-center space-y-2 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <UserCheck className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-xs font-semibold text-slate-600">No student enrollments yet</p>
          <p className="text-[11px] text-slate-400">Student registrations for your courses will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {enrollments.map((e) => (
            <div
              key={e.id}
              className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center overflow-hidden relative shrink-0">
                  {e.studentImage ? (
                    <Image src={e.studentImage} alt={e.studentName} fill className="object-cover" unoptimized />
                  ) : (
                    e.studentName.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{e.studentName}</p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 mt-0.5">
                    <CheckCircle2 className="w-2.5 h-2.5" /> Enrolled
                  </span>
                </div>
              </div>

              <div className="text-right min-w-0">
                <div className="flex items-center justify-end gap-1 text-xs font-bold text-slate-800 truncate">
                  <BookOpen className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span className="truncate max-w-[160px] sm:max-w-[220px]">{e.courseTitle}</span>
                </div>
                <div className="flex items-center justify-end gap-1 text-[10px] text-slate-400 mt-0.5 font-medium">
                  <Calendar className="w-3 h-3" />
                  <span>{new Date(e.enrolledAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
