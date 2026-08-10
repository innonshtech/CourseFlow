"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, PlayCircle, Heart, ShoppingCart, ArrowRight } from "lucide-react";

interface StudentQuickActionsProps {
  continueLearningUrl?: string | null;
}

export function StudentQuickActions({ continueLearningUrl }: StudentQuickActionsProps) {
  const actions = [
    {
      title: "Browse Courses",
      description: "Explore catalog & filter by category",
      icon: BookOpen,
      href: "/dashboard/courses",
      color: "text-blue-600 bg-blue-50 hover:border-blue-300",
    },
    {
      title: "Continue Learning",
      description: "Resume your active course player",
      icon: PlayCircle,
      href: continueLearningUrl || "/dashboard/my-learning",
      color: "text-indigo-600 bg-indigo-50 hover:border-indigo-300",
    },
    {
      title: "View Wishlist",
      description: "Check your saved courses",
      icon: Heart,
      href: "/dashboard/wishlist",
      color: "text-rose-600 bg-rose-50 hover:border-rose-300",
    },
    {
      title: "Open Cart",
      description: "Review cart & checkout",
      icon: ShoppingCart,
      href: "/dashboard/cart",
      color: "text-amber-600 bg-amber-50 hover:border-amber-300",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action, idx) => {
        const Icon = action.icon;
        return (
          <Link
            key={idx}
            href={action.href}
            className={`p-4 bg-white rounded-2xl border border-slate-200/80 hover:shadow-xs transition-all group flex items-center gap-3.5 ${action.color}`}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold shrink-0 group-hover:scale-105 transition-transform">
              <Icon className="w-5 h-5" />
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center justify-between">
                <span>{action.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </h4>
              <p className="text-[11px] text-slate-500 truncate mt-0.5">{action.description}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
