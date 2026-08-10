"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      if (user.role === Role.ADMIN) {
        router.replace("/admin/dashboard");
      } else if (user.role === Role.CREATOR) {
        router.replace("/creator/dashboard");
      } else {
        router.replace("/student/dashboard");
      }
    }
  }, [isLoading, isAuthenticated, user, router]);

  const getLogoLink = () => {
    if (!isAuthenticated || !user) return "/";
    if (user.role === Role.ADMIN) return "/admin/dashboard";
    if (user.role === Role.CREATOR) return "/creator/dashboard";
    if (user.role === Role.STUDENT) return "/student/dashboard";
    return "/";
  };

  if (isLoading || isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full relative flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 bg-white font-sans antialiased text-slate-900 selection:bg-blue-600 selection:text-white overflow-hidden">
      {/* Corner subtle blue gradient blobs (top-left & bottom-right) */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Center Brand Header */}
      <div className="relative z-10 mb-6 text-center">
        <Link
          href={getLogoLink()}
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
        >
          <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/25 group-hover:scale-105 transition-transform duration-200">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Innonsh<span className="text-blue-600"> Edu</span>
          </span>
        </Link>
      </div>

      {/* Main Authentication Card Container */}
      <div className="relative z-10 w-full max-w-md">
        {children}
      </div>

      {/* Footer copyright */}
      <div className="relative z-10 text-center text-xs text-slate-400 mt-8">
        © {new Date().getFullYear()} Innonsh Edu. All rights reserved.
      </div>
    </div>
  );
}

