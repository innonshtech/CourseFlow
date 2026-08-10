"use client";

import React from "react";
import { CourseFilterParams, CourseLevel } from "@/types/course";
import { Category } from "@/types/category";
import { cn } from "@/lib/utils";

interface CourseFiltersProps {
  status: CourseFilterParams["status"];
  categoryId?: string;
  level?: CourseLevel | "all";
  sort: CourseFilterParams["sort"];
  categories: Category[];
  onStatusChange: (status: CourseFilterParams["status"]) => void;
  onCategoryChange: (categoryId: string) => void;
  onLevelChange: (level: CourseLevel | "all") => void;
  onSortChange: (sort: CourseFilterParams["sort"]) => void;
}

const STATUS_TABS: { value: CourseFilterParams["status"]; label: string }[] = [
  { value: "all", label: "All Status" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Drafts" },
];

const LEVEL_OPTIONS: { value: CourseLevel | "all"; label: string }[] = [
  { value: "all", label: "All Levels" },
  { value: CourseLevel.BEGINNER, label: "Beginner" },
  { value: CourseLevel.INTERMEDIATE, label: "Intermediate" },
  { value: CourseLevel.ADVANCED, label: "Advanced" },
];

const SORT_OPTIONS: { value: CourseFilterParams["sort"]; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "title_asc", label: "Title A–Z" },
  { value: "title_desc", label: "Title Z–A" },
  { value: "price_asc", label: "Price Low to High" },
  { value: "price_desc", label: "Price High to Low" },
];

export function CourseFilters({
  status,
  categoryId = "all",
  level = "all",
  sort,
  categories,
  onStatusChange,
  onCategoryChange,
  onLevelChange,
  onSortChange,
}: CourseFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Status Filter Tabs */}
      <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-0.5">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => onStatusChange(tab.value)}
            className={cn(
              "px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150",
              status === tab.value
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Category Dropdown */}
      <select
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
        className="h-9 px-3 pr-8 text-xs font-medium bg-white border border-slate-200 rounded-xl text-slate-700 outline-none hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors cursor-pointer"
      >
        <option value="all">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* Level Dropdown */}
      <select
        value={level}
        onChange={(e) => onLevelChange(e.target.value as CourseLevel | "all")}
        aria-label="Filter by level"
        className="h-9 px-3 pr-8 text-xs font-medium bg-white border border-slate-200 rounded-xl text-slate-700 outline-none hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors cursor-pointer"
      >
        {LEVEL_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Sort Dropdown */}
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value as CourseFilterParams["sort"])}
        aria-label="Sort courses"
        className="h-9 px-3 pr-8 text-xs font-medium bg-white border border-slate-200 rounded-xl text-slate-700 outline-none hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors cursor-pointer"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
