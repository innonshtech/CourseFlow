"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Sparkles, Search, Menu, X, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";

export function PublicNavbar() {
  const router = useRouter();
  const pathname = usePathname();

  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Pages that already have their own page-level search bar or Landing page where navbar search is excluded
  const pagesWithPageLevelSearch = ["/", "/courses", "/categories"];
  const shouldShowNavbarSearch = !pagesWithPageLevelSearch.includes(pathname);

  const navItems = [
    { label: "Courses", href: "/courses" },
    { label: "Categories", href: "/categories" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  const isActiveRoute = (path: string) => {
    return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const getLogoLink = () => {
    if (!isAuthenticated || !user) return "/";
    if (user.role === Role.ADMIN) return "/admin/dashboard";
    if (user.role === Role.CREATOR) return "/creator/dashboard";
    if (user.role === Role.STUDENT) return "/student/dashboard";
    return "/";
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href={getLogoLink()} className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-base shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
            Innonsh<span className="text-blue-600"> Edu</span>
          </span>
        </Link>

        {/* Desktop Nav Links with Active Route Highlight */}
        <nav className="hidden md:flex items-center gap-6 text-base font-medium">
          {navItems.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-0.5 transition-all"
                    : "text-slate-700 hover:text-blue-600 font-medium border-b-2 border-transparent pb-0.5 transition-all"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Search Bar (Shown only on pages without page-level search) */}
        {shouldShowNavbarSearch && (
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center flex-1 max-w-xs relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search courses or creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-100/70 text-slate-900 rounded-xl focus:outline-none focus:bg-white border border-slate-200 transition-all placeholder:text-slate-400"
            />
          </form>
        )}

        {/* Auth CTAs for guests */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <Link
            href="/login"
            className="px-4 py-2 text-base font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            Log In
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-base font-medium rounded-xl transition-colors shadow-2xs"
          >
            <span>Sign Up</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-slate-900"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4 shadow-lg">
          {shouldShowNavbarSearch && (
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search courses or creators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-100 text-slate-900 rounded-xl focus:outline-none border border-slate-200"
              />
            </form>
          )}

          <nav className="flex flex-col space-y-1 text-base">
            {navItems.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={
                    active
                      ? "p-2.5 text-blue-600 font-bold bg-blue-50/80 rounded-xl transition-all"
                      : "p-2.5 text-slate-800 hover:bg-slate-50 font-medium rounded-xl transition-all"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex-1 text-center py-2 text-base font-medium text-slate-700 border border-slate-200 rounded-xl"
            >
              Log In
            </Link>
            <Link
              href="/register"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex-1 text-center py-2 bg-blue-600 text-white text-base font-medium rounded-xl"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
