"use client";

import React from "react";
import { CategoryFilterParams } from "@/types/category";
import { cn } from "@/lib/utils";

interface CategoryFiltersProps {
  status: CategoryFilterParams["status"];
  sort: CategoryFilterParams["sort"];
  onStatusChange: (status: CategoryFilterParams["status"]) => void;
  onSortChange: (sort: CategoryFilterParams["sort"]) => void;
}

const STATUS_TABS: { value: CategoryFilterParams["status"]; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

const SORT_OPTIONS: { value: CategoryFilterParams["sort"]; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "name_asc", label: "Name A–Z" },
  { value: "name_desc", label: "Name Z–A" },
];

export function CategoryFilters({
  status,
  sort,
  onStatusChange,
  onSortChange,
}: CategoryFiltersProps) {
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

      {/* Sort Dropdown */}
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value as CategoryFilterParams["sort"])}
        aria-label="Sort categories"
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
