"use client";

import React from "react";
import Link from "next/link";
import { Folder, ArrowRight, BookOpen } from "lucide-react";
import { Category } from "@/types/category";
import { useAuth } from "@/hooks/useAuth";

interface CategoryCardProps {
  category: Category & { _count?: { courses: number } };
  href?: string;
}

export function CategoryCard({ category, href }: CategoryCardProps) {
  const { isAuthenticated } = useAuth();
  const courseCount = category._count?.courses ?? 0;
  const defaultTarget = isAuthenticated
    ? `/categories/${category.id}`
    : `/login?callbackUrl=${encodeURIComponent(`/categories/${category.id}`)}`;
  const targetHref = href || defaultTarget;

  return (
    <Link
      href={targetHref}
      className="group bg-white rounded-2xl border border-slate-200/80 p-5 hover:border-blue-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Folder className="w-5 h-5" />
          </div>
          <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-slate-100 text-slate-700 rounded-full flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-slate-400" />
            {courseCount} {courseCount === 1 ? "course" : "courses"}
          </span>
        </div>

        <div>
          <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {category.name}
          </h3>
          {category.description && (
            <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </div>

      <div className="pt-4 mt-2 border-t border-slate-100 flex items-center text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
        <span>Explore Category</span>
        <ArrowRight className="w-3.5 h-3.5 ml-1" />
      </div>
    </Link>
  );
}
