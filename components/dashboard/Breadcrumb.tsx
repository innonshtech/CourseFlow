"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { BreadcrumbItem } from "@/types/dashboard";
import { usePageTitle } from "@/context/PageTitleContext";

const ROUTE_LABEL_MAP: Record<string, string> = {
  dashboard: "Dashboard",
  student: "Dashboard",
  courses: "Courses",
  creators: "Creators",
  categories: "Categories",
  "my-learning": "My Learning",
  wishlist: "Wishlist",
  cart: "Cart",
  purchases: "Purchased Courses",
  history: "Watch History",
  checkout: "Checkout",
  profile: "Profile",
  settings: "Settings",
  reviews: "Reviews",
  learn: "Learn",
  creator: "Creator",
  admin: "Admin",
};

/**
 * Helper to determine if a route segment is a database ID (e.g. CUID, CUID2, UUID)
 */
function isIdSegment(segment: string): boolean {
  if (ROUTE_LABEL_MAP[segment.toLowerCase()]) return false;
  // CUID / CUID2 / UUID / random alphanumeric ID pattern
  if (/^[a-z0-9]{15,}$/i.test(segment)) return true;
  if (/^[0-9a-f]{8}-[0-9a-f]{4}/i.test(segment)) return true;
  if (segment.length >= 16 && /\d/.test(segment)) return true;
  return false;
}

/**
 * Builds clean breadcrumb navigation links dynamically from current App Router pathname.
 * Ensures raw database IDs and route paths are never rendered in the UI.
 */
export function Breadcrumb() {
  const pathname = usePathname();
  const { pageTitle } = usePageTitle();

  const generateCrumbs = (): BreadcrumbItem[] => {
    const rawSegments = pathname.split("/").filter(Boolean);
    const items: BreadcrumbItem[] = [];

    // Root crumb
    items.push({ label: "Innonsh Edu", href: "/" });

    if (rawSegments.length === 0) {
      items.push({ label: "Dashboard", href: null });
      return items;
    }

    // Filter out redundant "student" prefix if "dashboard" or other student sub-routes follow
    const segments = rawSegments.filter((seg, index) => {
      if (seg === "student" && index === 0 && rawSegments.length > 1) {
        return false;
      }
      return true;
    });

    let accumulatedPath = "";

    segments.forEach((segment, index) => {
      accumulatedPath += `/${segment}`;
      const isLast = index === segments.length - 1;
      const prevSegment = index > 0 ? segments[index - 1].toLowerCase() : "";

      let label = "";

      if (isIdSegment(segment)) {
        // Dynamic ID segment: use dynamic pageTitle if set by component, or clean fallback
        if (pageTitle) {
          label = pageTitle;
        } else if (prevSegment === "courses") {
          label = "Course Details";
        } else if (prevSegment === "creators") {
          label = "Creator Profile";
        } else if (prevSegment === "categories") {
          label = "Category Details";
        } else {
          label = "Details";
        }
      } else if (ROUTE_LABEL_MAP[segment.toLowerCase()]) {
        label = ROUTE_LABEL_MAP[segment.toLowerCase()];
      } else {
        // Prettify fallback label (capitalize & replace hyphens)
        label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");
      }

      items.push({
        label,
        href: isLast ? null : accumulatedPath,
      });
    });

    return items;
  };

  const crumbs = generateCrumbs();

  return (
    <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
      <ol className="flex items-center gap-1.5 text-xs md:text-sm" role="list">
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          const isFirst = idx === 0;

          return (
            <li key={idx} className="flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-slate-400 shrink-0"
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  className="font-bold text-slate-900 truncate"
                  aria-current="page"
                >
                  {crumb.label}
                </span>
              ) : crumb.href ? (
                <Link
                  href={crumb.href}
                  className="text-slate-500 hover:text-slate-900 transition-colors truncate flex items-center gap-1 font-medium"
                >
                  {isFirst && <Home className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                  <span>{crumb.label}</span>
                </Link>
              ) : (
                <span className="text-slate-500 truncate flex items-center gap-1 font-medium">
                  {isFirst && <Home className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                  <span>{crumb.label}</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
