"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";

export function PublicFooter() {
  const { user, isAuthenticated } = useAuth();

  const getLogoLink = () => {
    if (!isAuthenticated || !user) return "/";
    if (user.role === Role.ADMIN) return "/admin/dashboard";
    if (user.role === Role.CREATOR) return "/creator/dashboard";
    if (user.role === Role.STUDENT) return "/student/dashboard";
    return "/";
  };

  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <Link href={getLogoLink()} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-base text-white tracking-tight">
                Innonsh<span className="text-blue-400"> Edu</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering educators, expert creators, and ambitious learners with world-class online courses and interactive tools.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-1.5 text-xs text-slate-400 font-medium">
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  Explore Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Top Topics</h4>
            <ul className="space-y-1.5 text-xs text-slate-400 font-medium">
              <li>
                <Link href="/courses?search=Development" className="hover:text-white transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/courses?search=Design" className="hover:text-white transition-colors">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link href="/courses?search=Business" className="hover:text-white transition-colors">
                  Business & Strategy
                </Link>
              </li>
              <li>
                <Link href="/courses?search=AI" className="hover:text-white transition-colors">
                  AI & Data Science
                </Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Account</h4>
            <ul className="space-y-1.5 text-xs text-slate-400 font-medium">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Student Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Create Student Account
                </Link>
              </li>
              <li>
                <Link href="/register?role=CREATOR" className="hover:text-white transition-colors">
                  Become an Instructor
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Innonsh Edu. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for global learners & creators.
          </p>
        </div>
      </div>
    </footer>
  );
}
