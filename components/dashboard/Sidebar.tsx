"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, PanelLeftClose, Lock, X, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/hooks/useSidebar";
import { useAuth } from "@/hooks/useAuth";
import { SidebarItem } from "@/components/dashboard/SidebarItem";
import { getNavGroups } from "@/constants/sidebar";
import { Role, CreatorVerificationStatus } from "@/types/auth";

import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export function Sidebar() {
  const router = useRouter();
  const { isCollapsed, toggleCollapsed } = useSidebar();
  const { user } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const { count: cartCount } = useCart();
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
    href === "/creator/updates" ||
    href === "/creator/community" ||
    href === "/creator/support";

  const getLogoLink = () => {
    if (!user) return "/";
    if (user.role === Role.ADMIN) return "/admin/dashboard";
    if (user.role === Role.CREATOR) return "/creator/dashboard";
    if (user.role === Role.STUDENT) return "/student/dashboard";
    return "/";
  };

  return (
    <>
      <aside
        aria-label="Main navigation"
        className={cn(
          "hidden md:flex flex-col fixed left-0 top-0 bottom-0 z-30 bg-white border-r border-slate-200 transition-all duration-200 ease-in-out select-none",
          isCollapsed ? "w-20" : "w-64"
        )}
      >
        {/* ── Brand Header & Collapse Toggle ─────────────────────────────────── */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-100 shrink-0">
          <Link
            href={getLogoLink()}
            className={cn(
              "flex items-center gap-2.5 outline-none rounded-xl focus-visible:ring-2 focus-visible:ring-blue-500",
              isCollapsed && "justify-center w-full"
            )}
          >
            <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            {!isCollapsed && (
              <span className="text-base font-bold tracking-tight text-slate-900 truncate">
                Innonsh Edu
              </span>
            )}
          </Link>

          {!isCollapsed && (
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <PanelLeftClose className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* ── Navigation List (Scrollable area) ─────────────────────────────── */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-6">
          {navGroups.map((group, groupIdx) => (
            <div key={groupIdx}>
              {group.title && !isCollapsed && (
                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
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
                      isCollapsed={isCollapsed}
                      isLocked={isItemLocked}
                      onLockedClick={() => setShowLockedModal(true)}
                      badge={
                        item.href === "/dashboard/wishlist" || item.href === "/student/wishlist"
                          ? wishlistCount
                          : item.href === "/dashboard/cart" || item.href === "/student/cart"
                          ? cartCount
                          : undefined
                      }
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* ── Role Badge Footer ────────────────────────────────────────────── */}
        <div className="shrink-0 p-3 border-t border-slate-100">
          <div
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100",
              isCollapsed && "justify-center px-2"
            )}
          >
            <span
              className={cn(
                "inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider",
                role === Role.ADMIN && "bg-emerald-50 text-emerald-600 border border-emerald-100",
                role === Role.CREATOR && "bg-purple-50 text-purple-600 border border-purple-100",
                role === Role.STUDENT && "bg-blue-50 text-blue-600 border border-blue-100"
              )}
            >
              {isCollapsed ? role.charAt(0) : role}
            </span>
            {!isCollapsed && (
              <span className="text-xs text-slate-500 font-medium truncate capitalize">
                Role Access
              </span>
            )}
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
