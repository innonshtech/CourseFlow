"use client";

import React from "react";
import { TrendingUp, BookOpen, CheckCircle2, Award } from "lucide-react";

interface LearningProgressOverviewProps {
  progress: {
    totalCompletedLessons: number;
    totalAvailableLessons: number;
    overallProgressPercentage: number;
    courseProgressList: Array<{
      id: string;
      title: string;
      progressPercentage: number;
      completedCount: number;
      totalLessons: number;
    }>;
  };
}

export function LearningProgressOverview({ progress }: LearningProgressOverviewProps) {
  const { totalCompletedLessons, totalAvailableLessons, overallProgressPercentage, courseProgressList } = progress;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Learning Progress Overview</h3>
          </div>
          <p className="text-xs text-slate-500">Overall lesson completion and course trajectory</p>
        </div>

        <span className="px-3 py-1 bg-emerald-50 text-emerald-700 font-extrabold text-xs rounded-full border border-emerald-100">
          {overallProgressPercentage}% Overall
        </span>
      </div>

      {/* Progress Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 text-xs">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Completed Lessons</span>
          <p className="text-base font-extrabold text-slate-900 mt-0.5">{totalCompletedLessons}</p>
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Lessons</span>
          <p className="text-base font-extrabold text-slate-900 mt-0.5">{totalAvailableLessons}</p>
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Active Courses</span>
          <p className="text-base font-extrabold text-slate-900 mt-0.5">{courseProgressList.length}</p>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
          <span>Overall Course Completion</span>
          <span className="text-emerald-600 font-bold">{overallProgressPercentage}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5">
          <div
            style={{ width: `${overallProgressPercentage}%` }}
            className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 rounded-full transition-all duration-500"
          />
        </div>
      </div>

      {/* Per Course Mini Progress Breakdown */}
      {courseProgressList.length > 0 && (
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Top Enrolled Courses</p>
          <div className="space-y-2">
            {courseProgressList.slice(0, 3).map((item) => (
              <div key={item.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-800 truncate max-w-[200px] sm:max-w-[300px]">{item.title}</span>
                  <span className="text-blue-600 font-bold text-[11px]">{item.progressPercentage}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${item.progressPercentage}%` }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
