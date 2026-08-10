"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { toast } from "sonner";

interface DropdownMenuItem {
  label: string;
  href?: string;
  icon: React.ElementType;
  onClick?: () => void;
  destructive?: boolean;
  separator?: boolean;
}

/** Derives 1–2 uppercase initials from user name */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function UserDropdown() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const settingsHref =
    user?.role === Role.ADMIN
      ? "/admin/settings"
      : user?.role === Role.CREATOR
      ? "/creator/settings"
      : "/student/settings";

  const handleLogout = useCallback(async () => {
    setIsLoggingOut(true);
    setIsOpen(false);
    try {
      await logout();
      toast.success("Signed out successfully");
      window.location.href = "/";
    } catch {
      toast.error("Failed to sign out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }, [logout]);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!user) return null;

  const initials = getInitials(user.name);

  const menuItems: DropdownMenuItem[] = [
    { label: "Settings", href: settingsHref, icon: Settings, separator: true },
    {
      label: isLoggingOut ? "Signing out…" : "Logout",
      icon: LogOut,
      onClick: handleLogout,
      destructive: true,
    },
  ];

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        type="button"
        id="user-menu-button"
        onClick={() => setIsOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="user-menu-dropdown"
        disabled={isLoggingOut}
        className={cn(
          "flex items-center gap-2 p-1.5 rounded-xl border border-transparent transition-all duration-150 outline-none",
          "hover:bg-slate-100/80 hover:border-slate-200",
          "focus-visible:ring-2 focus-visible:ring-blue-500",
          "disabled:opacity-60 disabled:cursor-not-allowed"
        )}
      >
        {/* User Avatar */}
        <div
          className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-xs shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          {user.profileImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.profileImage}
              alt={user.name}
              className="h-full w-full object-cover"
            />
          ) : (
            initials
          )}
        </div>

        {/* User Name & Role (hidden on narrow screens) */}
        <div className="hidden md:block text-left min-w-0 pr-1">
          <p className="text-xs font-semibold text-slate-900 truncate leading-tight">
            {user.name}
          </p>
          <p className="text-[10px] text-slate-500 leading-tight capitalize">
            {user.role.toLowerCase()}
          </p>
        </div>

        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 text-slate-400 transition-transform duration-150 hidden md:block",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          id="user-menu-dropdown"
          role="menu"
          aria-labelledby="user-menu-button"
          className={cn(
            "absolute right-0 top-full mt-2 w-60 z-50",
            "bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50",
            "animate-in fade-in zoom-in-95 duration-150 origin-top-right"
          )}
        >
          {/* Display Header: Avatar, Name, Email */}
          <div className="p-3.5 border-b border-slate-100 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0 overflow-hidden shadow-2xs">
              {user.profileImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                {user.name}
              </p>
              <p className="text-xs text-slate-500 truncate mt-0.5">
                {user.email}
              </p>
            </div>
          </div>

          {/* Action List */}
          <div className="p-1.5 space-y-0.5">
            {menuItems.map((item) => {
              const Icon = item.icon;

              if (item.href) {
                return (
                  <React.Fragment key={item.label}>
                    {item.separator && (
                      <div className="my-1 h-px bg-slate-100 mx-1" aria-hidden="true" />
                    )}
                    <Link
                      href={item.href}
                      role="menuitem"
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-2.5 w-full px-3 py-2 text-xs md:text-sm font-medium rounded-xl transition-colors outline-none",
                        "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
                        "focus-visible:ring-2 focus-visible:ring-blue-500"
                      )}
                    >
                      <Icon className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </React.Fragment>
                );
              }

              return (
                <React.Fragment key={item.label}>
                  {item.separator && (
                    <div className="my-1 h-px bg-slate-100 mx-1" aria-hidden="true" />
                  )}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={item.onClick}
                    disabled={isLoggingOut}
                    className={cn(
                      "flex items-center gap-2.5 w-full px-3 py-2 text-xs md:text-sm font-medium rounded-xl transition-colors outline-none text-left",
                      "focus-visible:ring-2 focus-visible:ring-rose-500",
                      "disabled:opacity-50 disabled:cursor-not-allowed",
                      item.destructive
                        ? "text-rose-600 hover:bg-rose-50"
                        : "text-slate-700 hover:bg-slate-100"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-4 h-4 shrink-0",
                        item.destructive ? "text-rose-500" : "text-slate-400"
                      )}
                      aria-hidden="true"
                    />
                    {item.label}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
