"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X, Sparkles, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/useSidebar";
import { useAuth } from "@/hooks/useAuth";
import { SidebarItem } from "@/components/dashboard/SidebarItem";
import { getNavGroups } from "@/constants/sidebar";
import { Role, CreatorVerificationStatus } from "@/types/auth";

export function MobileSidebar() {
  const router = useRouter();
  const { isMobileOpen, closeMobile } = useSidebar();
  const { user } = useAuth();
  const [showLockedModal, setShowLockedModal] = useState(false);

  const role = user?.role ?? Role.STUDENT;
  const navGroups = getNavGroups(role);

  const isUnapprovedCreator =
    user?.role === Role.CREATOR &&
    user?.verificationStatus !== CreatorVerificationStatus.APPROVED;

  const isUnlockedCreatorItem = (href: string) =>
    href === "/creator/dashboard" ||
    href === "/creator" ||
    href === "/creator/settings" ||
    href === "/creator/profile" ||
    href === "/creator/support";

  const getLogoLink = () => {
    if (!user) return "/";
    if (user.role === Role.ADMIN) return "/admin/dashboard";
    if (user.role === Role.CREATOR) return "/creator/dashboard";
    if (user.role === Role.STUDENT) return "/student/dashboard";
    return "/";
  };

  // Close on Escape key press
  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen, closeMobile]);

  // Lock body scroll while mobile drawer is active
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        aria-hidden="true"
        onClick={closeMobile}
        className={cn(
          "md:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300",
          isMobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Drawer Slide-in Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          "md:hidden fixed inset-y-0 left-0 z-50 w-72 flex flex-col bg-white border-r border-slate-200 shadow-2xl",
          "transition-transform duration-300 ease-in-out will-change-transform",
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-100 shrink-0">
          <Link
            href={getLogoLink()}
            onClick={closeMobile}
            className="flex items-center gap-2.5 outline-none rounded-xl focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="text-base font-bold tracking-tight text-slate-900">
              Innonsh Edu
            </span>
          </Link>

          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close navigation menu"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Nav Groups */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {navGroups.map((group, idx) => (
            <div key={idx}>
              {group.title && (
                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 select-none">
                  {group.title}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isItemLocked =
                    isUnapprovedCreator && !isUnlockedCreatorItem(item.href);

                  return (
                    <SidebarItem
                      key={item.href}
                      href={item.href}
                      label={item.label}
                      icon={item.icon}
                      exact={item.exact}
                      isCollapsed={false}
                      isLocked={isItemLocked}
                      onLockedClick={() => {
                        closeMobile();
                        setShowLockedModal(true);
                      }}
                      onClick={closeMobile}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="shrink-0 p-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <p className="text-sm font-semibold text-slate-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {user?.email}
              </p>
            </div>
            <span
              className={cn(
                "shrink-0 text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border",
                role === Role.ADMIN && "bg-emerald-50 text-emerald-600 border-emerald-100",
                role === Role.CREATOR && "bg-purple-50 text-purple-600 border-purple-100",
                role === Role.STUDENT && "bg-blue-50 text-blue-600 border-blue-100"
              )}
            >
              {role}
            </span>
          </div>
        </div>
      </aside>

      {/* ── Locked Feature Verification Modal ────────────────────────────────────── */}
      {showLockedModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-amber-200 max-w-md w-full p-6 space-y-4 shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => setShowLockedModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Feature Locked</h3>
                <p className="text-xs text-amber-700 font-semibold">Verification Required</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-700 text-xs leading-relaxed space-y-2">
              <p className="font-semibold text-slate-900">
                Your creator account is currently under verification.
              </p>
              <p>
                Complete the verification process and wait for admin approval to unlock all creator features.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowLockedModal(false);
                  router.push("/creator/dashboard");
                }}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
              >
                View Dashboard Status
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
