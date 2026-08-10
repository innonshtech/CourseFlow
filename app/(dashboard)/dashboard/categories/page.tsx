"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Tag, Search, BookOpen, ArrowRight, Loader2, Layers, Compass } from "lucide-react";
import { Category } from "@/types/category";
import { categoryClientService } from "@/services/category";
import { Input } from "@/components/ui/Input";

export default function StudentCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsLoading(true);
    categoryClientService
      .getCategories({ limit: 100 })
      .then((res) => {
        if (res.data?.categories) {
          setCategories(res.data.categories);
        }
      })
      .catch(() => {})
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (cat.description && cat.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-blue-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-bold text-white border border-white/20">
            <Tag className="w-3.5 h-3.5" />
            <span>Category Exploration</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Explore Course Topics & Categories</h1>
          <p className="text-blue-100 text-sm leading-relaxed">
            Browse our structured course topics to find specialized courses aligned with your learning goals.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 text-center min-w-[200px] shrink-0">
          <span className="text-3xl font-extrabold text-white block">{categories.length}</span>
          <span className="text-xs font-medium text-blue-100 uppercase tracking-wider block mt-1">Available Categories</span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="w-full sm:w-80">
          <Input
            type="text"
            placeholder="Search categories & topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            className="h-10 text-xs"
          />
        </div>

        <span className="text-xs text-slate-500 font-medium">
          Showing <span className="font-bold text-slate-900">{filteredCategories.length}</span> of {categories.length} categories
        </span>
      </div>

      {/* Main Categories Grid */}
      {isLoading ? (
        <div className="py-24 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
          <p className="text-xs font-semibold text-slate-600">Loading course categories...</p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
          <Tag className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-sm font-bold text-slate-900">No categories found</h3>
          <p className="text-xs text-slate-500">No categories match your search &ldquo;{searchQuery}&rdquo;.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold">
                    <Layers className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 text-xs font-extrabold bg-slate-100 text-slate-700 rounded-lg border border-slate-200">
                    {cat._count?.courses ?? 0} Courses
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">{cat.name}</h3>
                  {cat.description ? (
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 mt-1 italic">
                      Explore courses in {cat.name}.
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Link
                  href={`/dashboard/courses?categoryId=${cat.id}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors border border-blue-200"
                >
                  <Compass className="w-4 h-4" />
                  <span>Browse {cat.name} Courses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
