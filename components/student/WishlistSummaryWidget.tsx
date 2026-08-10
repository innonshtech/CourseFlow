"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ArrowRight, BookOpen } from "lucide-react";
import { formatPrice } from "@/utils/currency";

interface WishlistSummaryItem {
  id: string;
  courseId: string;
  title: string;
  price: number;
  discountPrice: number | null;
  thumbnailUrl: string | null;
  categoryName: string;
}

interface WishlistSummaryWidgetProps {
  summary: {
    count: number;
    items: WishlistSummaryItem[];
  };
}

export function WishlistSummaryWidget({ summary }: WishlistSummaryWidgetProps) {
  const { count, items } = summary;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xs">
              <Heart className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Wishlist Summary</h3>
          </div>
          <p className="text-xs text-slate-500">Saved courses on your watchlist</p>
        </div>

        <Link
          href="/dashboard/wishlist"
          className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          View All ({count}) <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="py-8 text-center space-y-2 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <p className="text-xs font-semibold text-slate-600">Wishlist is empty</p>
          <p className="text-[11px] text-slate-400">Save courses you are interested in for later.</p>
          <Link
            href="/dashboard/courses"
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg mt-1"
          >
            Explore Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/dashboard/courses/${item.courseId}`}
              className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between gap-3 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-10 rounded-lg bg-slate-200 overflow-hidden shrink-0">
                  {item.thumbnailUrl ? (
                    <Image src={item.thumbnailUrl} alt={item.title} fill className="object-cover" unoptimized />
                  ) : (
                    <div className="w-full h-full bg-indigo-600 text-white text-[9px] font-bold flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                    {item.categoryName}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate max-w-[160px] sm:max-w-[200px]">
                    {item.title}
                  </h4>
                </div>
              </div>

              <span className="text-xs font-extrabold text-slate-900 shrink-0">
                {formatPrice(item.discountPrice ?? item.price)}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
