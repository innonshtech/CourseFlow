"use client";

import React, { useState } from "react";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { CourseFilterParams, CourseLevel } from "@/types/course";
import { Category } from "@/types/category";

interface CourseFiltersBarProps {
  categories: Category[];
  filterParams: CourseFilterParams;
  onFilterChange: (newParams: Partial<CourseFilterParams>) => void;
  onResetFilters: () => void;
}

export function CourseFiltersBar({
  categories,
  filterParams,
  onFilterChange,
  onResetFilters,
}: CourseFiltersBarProps) {
  const [searchInput, setSearchInput] = useState(filterParams.search || "");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange({ search: searchInput, page: 1 });
  };

  const hasActiveFilters =
    Boolean(filterParams.search) ||
    (filterParams.categoryId && filterParams.categoryId !== "all") ||
    (filterParams.level && filterParams.level !== "all") ||
    (filterParams.language && filterParams.language !== "all") ||
    (filterParams.priceType && filterParams.priceType !== "all") ||
    (filterParams.sort && filterParams.sort !== "newest");

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm space-y-4">
      {/* Search Input Bar */}
      <form onSubmit={handleSearchSubmit} className="relative w-full">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search courses by title, topic, or keyword..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full pl-10 pr-24 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-xs"
        >
          Search
        </button>
      </form>

      {/* Filters Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2 border-t border-slate-100 text-xs">
        {/* Category Dropdown */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1">Category</label>
          <select
            value={filterParams.categoryId || "all"}
            onChange={(e) => onFilterChange({ categoryId: e.target.value, page: 1 })}
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Level Dropdown */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1">Difficulty Level</label>
          <select
            value={filterParams.level || "all"}
            onChange={(e) =>
              onFilterChange({
                level: (e.target.value as CourseLevel | "all") || "all",
                page: 1,
              })
            }
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Levels</option>
            <option value={CourseLevel.BEGINNER}>Beginner</option>
            <option value={CourseLevel.INTERMEDIATE}>Intermediate</option>
            <option value={CourseLevel.ADVANCED}>Advanced</option>
          </select>
        </div>

        {/* Price Dropdown */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1">Price</label>
          <select
            value={filterParams.priceType || "all"}
            onChange={(e) =>
              onFilterChange({
                priceType: (e.target.value as CourseFilterParams["priceType"]) || "all",
                page: 1,
              })
            }
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Prices</option>
            <option value="free">Free Only</option>
            <option value="paid">Paid Only</option>
          </select>
        </div>

        {/* Sort Dropdown */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 block mb-1">Sort By</label>
          <select
            value={filterParams.sort || "newest"}
            onChange={(e) =>
              onFilterChange({
                sort: (e.target.value as CourseFilterParams["sort"]) || "newest",
                page: 1,
              })
            }
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-none focus:border-blue-500"
          >
            <option value="newest">Newest First</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* Reset Button */}
        <div className="flex items-end">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                onResetFilters();
              }}
              className="w-full h-9 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
