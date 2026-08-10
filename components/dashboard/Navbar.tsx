"use client";

import React from "react";
import { Menu, PanelLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/useSidebar";
import { Breadcrumb } from "@/components/dashboard/Breadcrumb";
import { UserDropdown } from "@/components/dashboard/UserDropdown";
import { NotificationBell } from "@/components/notifications/NotificationBell";

export function Navbar() {
  const { toggleMobile, toggleCollapsed, isCollapsed } = useSidebar();

  return (
    <header
      className={cn(
        "h-16 flex items-center justify-between gap-4 px-4 md:px-6 bg-white border-b border-slate-200 fixed top-0 right-0 z-20 transition-all duration-200 ease-in-out whitespace-nowrap select-none",
        isCollapsed ? "left-0 md:left-20" : "left-0 md:left-64"
      )}
    >
      {/* ── Left Side: Sidebar Toggle & Breadcrumb ────────────────────────── */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={toggleMobile}
          aria-label="Open mobile navigation menu"
          className={cn(
            "md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          )}
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Desktop/Tablet Collapse Toggle (shown when collapsed) */}
        {isCollapsed && (
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className={cn(
              "hidden md:flex p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            )}
          >
            <PanelLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        {/* Breadcrumb component */}
        <Breadcrumb />
      </div>

      {/* ── Right Side: Notification Bell & User Dropdown ───────────────────────── */}
      <div className="flex items-center gap-3 shrink-0">
        <NotificationBell />
        <UserDropdown />
      </div>
    </header>
  );
}
