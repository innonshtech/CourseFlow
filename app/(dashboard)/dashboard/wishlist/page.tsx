"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Heart, Search, Compass, BookOpen, Loader2 } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { WishlistCard } from "@/components/wishlist/WishlistCard";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Role } from "@/types/auth";
import { Button } from "@/components/ui/Button";

export default function StudentWishlistPage() {
  return (
    <ProtectedRoute allowedRoles={[Role.STUDENT]}>
      <WishlistContent />
    </ProtectedRoute>
  );
}

function WishlistContent() {
  const { wishlistItems, count, isLoading } = useWishlist();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return wishlistItems;
    const query = searchTerm.toLowerCase();
    return wishlistItems.filter((item) => {
      const titleMatch = item.course.title.toLowerCase().includes(query);
      const categoryMatch = item.course.category?.name.toLowerCase().includes(query);
      const creatorMatch = item.course.creator?.name.toLowerCase().includes(query);
      return titleMatch || categoryMatch || creatorMatch;
    });
  }, [wishlistItems, searchTerm]);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5 fill-rose-500" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                My Wishlist
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-700">
                {count} {count === 1 ? "course" : "courses"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Saved courses for your future learning journey.
            </p>
          </div>
        </div>

        {/* Action Button to Browse */}
        <Link
          href="/dashboard/courses"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors shrink-0"
        >
          <Compass className="w-4 h-4" />
          <span>Explore More Courses</span>
        </Link>
      </div>

      {/* Search Bar when items exist */}
      {count > 0 && (
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search saved courses..."
            className="w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-xl text-xs md:text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>
      )}

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 animate-pulse"
            >
              <div className="aspect-video bg-slate-100 rounded-xl" />
              <div className="h-4 bg-slate-200 rounded w-3/4" />
              <div className="h-3 bg-slate-100 rounded w-1/2" />
              <div className="h-9 bg-slate-100 rounded-xl mt-4" />
            </div>
          ))}
        </div>
      )}

      {/* Wishlist Grid */}
      {!isLoading && filteredItems.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <WishlistCard key={item.wishlistId} course={item.course} />
          ))}
        </div>
      )}

      {/* Search Empty State */}
      {!isLoading && count > 0 && filteredItems.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center space-y-3 max-w-md mx-auto my-8">
          <Search className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No matching saved courses</h3>
          <p className="text-xs text-slate-500">
            No wishlist items match your search &ldquo;{searchTerm}&rdquo;.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSearchTerm("")}
          >
            Clear Search Filter
          </Button>
        </div>
      )}

      {/* Wishlist Empty State */}
      {!isLoading && count === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center max-w-lg mx-auto space-y-4 my-8">
          <div className="w-16 h-16 rounded-3xl bg-rose-50 border border-rose-100 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">Your Wishlist is Empty</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Explore our extensive catalog of published courses and click the heart icon to save courses for later!
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/dashboard/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Browse All Courses</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
