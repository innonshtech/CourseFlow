"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type LucideIcon, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEnrollmentContext } from "@/context/EnrollmentContext";

interface SidebarItemProps {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
  isCollapsed?: boolean;
  badge?: string | number;
  isLocked?: boolean;
  onLockedClick?: () => void;
  onClick?: () => void;
}

function checkIsEnrolledCoursePage(
  pathname: string,
  isEnrolledFn: (id: string) => boolean
): boolean {
  if (!pathname) return false;

  // 1. Course player / lesson workspace: e.g., /dashboard/courses/[id]/learn or /student/courses/[id]/learn
  const learnMatch =
    pathname.match(/\/(?:dashboard|student)\/courses\/([^/]+)\/learn(?:\/.*)?$/) ||
    pathname.match(/\/courses\/([^/]+)\/learn(?:\/.*)?$/);

  if (learnMatch) {
    return true;
  }

  // 2. Course details page: e.g., /dashboard/courses/[id] or /student/courses/[id]
  const detailsMatch =
    pathname.match(/\/(?:dashboard|student)\/courses\/([^/]+)$/) ||
    pathname.match(/\/courses\/([^/]+)$/);

  if (detailsMatch) {
    const courseId = detailsMatch[1];
    const nonCourseSegments = [
      "new",
      "categories",
      "cart",
      "checkout",
      "history",
      "my-learning",
      "purchases",
      "reviews",
      "settings",
      "support",
      "wishlist",
    ];
    if (courseId && !nonCourseSegments.includes(courseId)) {
      return isEnrolledFn(courseId);
    }
  }

  return false;
}

export function SidebarItem({
  href,
  label,
  icon: Icon,
  exact = false,
  isCollapsed = false,
  badge,
  isLocked = false,
  onLockedClick,
  onClick,
}: SidebarItemProps) {
  const pathname = usePathname();
  const { isEnrolled } = useEnrollmentContext();

  // Active navigation detection logic
  let isActive = false;

  const isStudentDashboard = href === "/student/dashboard" || href === "/dashboard";
  const isCreatorDashboard = href === "/creator/dashboard" || href === "/creator";
  const isAdminDashboard = href === "/admin/dashboard" || href === "/admin";
  const isMyLearning = href === "/dashboard/my-learning" || href === "/student/my-learning";
  const isBrowseCourses = href === "/dashboard/courses" || href === "/student/courses";

  const isEnrolledCoursePage = checkIsEnrolledCoursePage(pathname, isEnrolled);

  if (isMyLearning) {
    isActive =
      pathname === "/dashboard/my-learning" ||
      pathname === "/student/my-learning" ||
      isEnrolledCoursePage;
  } else if (isBrowseCourses) {
    if (isEnrolledCoursePage) {
      isActive = false;
    } else if (exact) {
      isActive = pathname === href;
    } else {
      isActive =
        pathname === href ||
        pathname === "/student/courses" ||
        (pathname.startsWith("/dashboard/courses/") &&
          !pathname.endsWith("/courses/new"));
    }
  } else if (isStudentDashboard) {
    isActive = pathname === "/student/dashboard" || pathname === "/dashboard";
  } else if (isCreatorDashboard) {
    isActive = pathname === "/creator/dashboard" || pathname === "/creator";
  } else if (isAdminDashboard) {
    isActive = pathname === "/admin/dashboard" || pathname === "/admin";
  } else if (exact) {
    isActive = pathname === href;
  } else {
    if (href === "/creator/courses" && pathname === "/creator/courses/new") {
      isActive = false;
    } else {
      isActive = pathname === href || pathname.startsWith(href + "/");
    }
  }

  const hasBadge = badge !== undefined && badge !== null && badge !== 0;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isLocked) {
      e.preventDefault();
      if (onLockedClick) {
        onLockedClick();
      }
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <Link
      href={isLocked ? "#" : href}
      onClick={handleClick}
      aria-label={isCollapsed ? (isLocked ? `${label} (Locked)` : label) : undefined}
      aria-current={isActive ? "page" : undefined}
      title={isCollapsed ? (isLocked ? `${label} (Locked - Verification Pending)` : label) : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium transition-all duration-150 outline-none select-none",
        "focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1",
        isActive
          ? "bg-blue-50 text-blue-600 font-semibold shadow-xs"
          : isLocked
          ? "text-slate-500 hover:bg-amber-50/70 hover:text-slate-900 cursor-pointer"
          : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900",
        isCollapsed && "justify-center px-2"
      )}
    >
      {/* Active Indicator Bar */}
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-blue-600 rounded-r-full"
        />
      )}

      {/* Icon Container */}
      <div className="relative flex items-center justify-center shrink-0">
        <Icon
          className={cn(
            "transition-colors duration-150",
            isCollapsed ? "w-5 h-5" : "w-5 h-5",
            isActive
              ? "text-blue-600"
              : isLocked
              ? "text-slate-400 group-hover:text-amber-600"
              : "text-slate-400 group-hover:text-slate-700"
          )}
          aria-hidden="true"
        />

        {/* Collapsed Lock Badge */}
        {isCollapsed && isLocked && (
          <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 rounded-full bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shadow-xs">
            <Lock className="w-2.5 h-2.5" />
          </span>
        )}

        {/* Collapsed Badge Dot */}
        {isCollapsed && !isLocked && hasBadge && (
          <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
        )}
      </div>

      {/* Label, Lock Icon & Badge */}
      {!isCollapsed && (
        <>
          <span className="truncate leading-none flex-1 flex items-center gap-1.5">
            {isLocked && <Lock className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />}
            <span className={cn(isLocked && "text-slate-600 group-hover:text-slate-900")}>{label}</span>
          </span>
          {hasBadge && (
            <span className="px-2 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-700 shrink-0">
              {badge}
            </span>
          )}
        </>
      )}
    </Link>
  );
}
