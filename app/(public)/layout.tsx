"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { PublicNavbar } from "@/components/public/PublicNavbar";
import { PublicFooter } from "@/components/public/PublicFooter";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      if (user.role === Role.ADMIN) {
        router.replace("/admin/dashboard");
      } else if (user.role === Role.CREATOR) {
        router.replace("/creator/dashboard");
      } else if (pathname.startsWith("/courses/")) {
        const courseId = pathname.replace("/courses/", "");
        router.replace(courseId ? `/dashboard/courses/${courseId}` : "/dashboard/courses");
      } else if (pathname.startsWith("/categories/")) {
        const categoryId = pathname.replace("/categories/", "");
        router.replace(categoryId ? `/dashboard/courses?categoryId=${categoryId}` : "/dashboard/categories");
      } else {
        router.replace("/student/dashboard");
      }
    }
  }, [isLoading, isAuthenticated, user, router, pathname]);

  // Prevent flash of public content for authenticated users before redirect
  if (isLoading || isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      <PublicNavbar />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
