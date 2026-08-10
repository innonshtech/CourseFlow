"use client";

import React from "react";
import Link from "next/link";
import { Layers, ArrowRight, BookOpen } from "lucide-react";

export default function CreatorCategoriesPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-2xs text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
          <Layers className="w-7 h-7" />
        </div>

        <div className="space-y-2 max-w-lg mx-auto">
          <h1 className="text-xl font-bold text-slate-900">Category Management is Admin-Only</h1>
          <p className="text-xs text-slate-600 leading-relaxed">
            Platform categories are managed by system administrators. When creating or editing courses, creators select from available active platform categories.
          </p>
        </div>

        <div className="pt-2 flex justify-center gap-3">
          <Link
            href="/creator/courses/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>Create Course with Category</span>
          </Link>
          <Link
            href="/creator/courses"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
          >
            <span>My Courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
