"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, Clock, Heart, ShoppingCart, Award } from "lucide-react";

interface StudentQuickStatsProps {
  stats: {
    enrolledCourses: number;
    completedCourses: number;
    inProgressCourses: number;
    wishlistCount: number;
    cartCount: number;
    certificatesCount: number;
  };
}

export function StudentQuickStats({ stats }: StudentQuickStatsProps) {
  const statItems = [
    {
      title: "Enrolled Courses",
      value: stats.enrolledCourses,
      subtitle: "Active learning queue",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-600 border-blue-100",
      href: "/dashboard/my-learning",
    },
    {
      title: "Completed",
      value: stats.completedCourses,
      subtitle: "100% finished courses",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
      href: "/dashboard/my-learning?status=completed",
    },
    {
      title: "In Progress",
      value: stats.inProgressCourses,
      subtitle: "Lessons underway",
      icon: Clock,
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
      href: "/dashboard/my-learning?status=in-progress",
    },
    {
      title: "Wishlist Count",
      value: stats.wishlistCount,
      subtitle: "Saved for later",
      icon: Heart,
      color: "bg-rose-50 text-rose-600 border-rose-100",
      href: "/dashboard/wishlist",
    },
    {
      title: "Cart Count",
      value: stats.cartCount,
      subtitle: "Items in cart",
      icon: ShoppingCart,
      color: "bg-amber-50 text-amber-600 border-amber-100",
      href: "/dashboard/cart",
    },
    {
      title: "Certificates",
      value: stats.certificatesCount,
      subtitle: "Verified completions",
      icon: Award,
      color: "bg-purple-50 text-purple-600 border-purple-100",
      href: "/dashboard/my-learning",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {statItems.map((item, idx) => {
        const Icon = item.icon;

        return (
          <Link
            key={idx}
            href={item.href}
            className="bg-white rounded-2xl border border-slate-200/80 p-4 hover:border-blue-300 hover:shadow-xs transition-all group space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {item.title}
              </span>
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold border ${item.color}`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>

            <p className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
              {item.value}
            </p>
            <p className="text-[10px] text-slate-400 font-medium truncate">{item.subtitle}</p>
          </Link>
        );
      })}
    </div>
  );
}
