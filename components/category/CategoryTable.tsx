"use client";

import React from "react";
import Image from "next/image";
import { Edit2, Trash2, RotateCcw, BookOpen } from "lucide-react";
import { Category } from "@/types/category";
import { cn } from "@/lib/utils";

export interface CategoryTableProps {
  categories: Category[];
  isLoading: boolean;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  onRestore: (category: Category) => void;
}

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-50">
      {[...Array(6)].map((_, i) => (
        <td key={i} className="px-4 py-3.5">
          <div className="h-4 bg-slate-100 rounded-lg animate-pulse" />
        </td>
      ))}
    </tr>
  );
}

export function CategoryTable({
  categories,
  isLoading,
  onEdit,
  onDelete,
  onRestore,
}: CategoryTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-100">
      <table className="w-full text-sm" role="grid">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-100">
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider w-12">
              #
            </th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Category
            </th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Slug
            </th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Courses
            </th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Status
            </th>
            <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            [...Array(6)].map((_, i) => <SkeletonRow key={i} />)
          ) : categories.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-16 text-center">
                <div className="flex flex-col items-center gap-3 text-slate-400">
                  <div className="h-14 w-14 rounded-full bg-slate-100 flex items-center justify-center">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-600">No categories found</p>
                    <p className="text-xs mt-1">Try adjusting your filters or create a new category.</p>
                  </div>
                </div>
              </td>
            </tr>
          ) : (
            categories.map((cat, idx) => (
              <tr
                key={cat.id}
                className={cn(
                  "border-b border-slate-50 transition-colors",
                  "hover:bg-slate-50/60",
                  !cat.isActive && "opacity-60"
                )}
              >
                {/* # */}
                <td className="px-4 py-3.5 text-xs text-slate-400 font-medium">
                  {idx + 1}
                </td>

                {/* Category (image + name + description) */}
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    {cat.image ? (
                      <div className="relative h-9 w-9 rounded-xl overflow-hidden border border-slate-100 shrink-0">
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          className="object-cover"
                          sizes="36px"
                        />
                      </div>
                    ) : (
                      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center shrink-0">
                        <span className="text-base font-bold text-blue-600 leading-none">
                          {cat.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{cat.name}</p>
                      {cat.description && (
                        <p className="text-xs text-slate-400 truncate max-w-[220px]">
                          {cat.description}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                {/* Slug */}
                <td className="px-4 py-3.5">
                  <code className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg font-mono">
                    {cat.slug}
                  </code>
                </td>

                {/* Courses count */}
                <td className="px-4 py-3.5">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                    <BookOpen className="w-3.5 h-3.5" />
                    {cat._count?.courses ?? 0}
                  </span>
                </td>

                {/* Status badge */}
                <td className="px-4 py-3.5">
                  {cat.isActive ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      Inactive
                    </span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-4 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    {/* Edit */}
                    <button
                      type="button"
                      onClick={() => onEdit(cat)}
                      aria-label={`Edit ${cat.name}`}
                      className="h-8 w-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    {cat.isActive ? (
                      /* Deactivate */
                      <button
                        type="button"
                        onClick={() => onDelete(cat)}
                        aria-label={`Deactivate ${cat.name}`}
                        className="h-8 w-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      /* Restore */
                      <button
                        type="button"
                        onClick={() => onRestore(cat)}
                        aria-label={`Restore ${cat.name}`}
                        className="h-8 w-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
