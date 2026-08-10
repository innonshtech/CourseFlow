"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Role, CreatorVerificationStatus } from "@/types/auth";

interface DashboardAuthGateProps {
  children: React.ReactNode;
}

/**
 * Route Protection Gate for Phase 2 Shared Dashboard.
 * 
 * Verifies session authentication and enforces role authorization:
 * - Unauthenticated users -> Redirected to /login
 * - Role-based route authorization:
 *   - /admin/** requires ADMIN role
 *   - /creator/** requires CREATOR or ADMIN role
 *   - /dashboard/** accessible to authenticated users
 * - Creator Verification:
 *   - Unapproved creators (PENDING, REJECTED, SUSPENDED) attempting to access locked creator pages
 *     (e.g., /creator/courses, /creator/analytics, /creator/earnings) -> Redirected to /creator/dashboard
 */
export function DashboardAuthGate({ children }: DashboardAuthGateProps) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) return;

    // Redirect unauthenticated requests to login
    if (!isAuthenticated || !user) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
      return;
    }

    // Role-based route checks
    const isAdminRoute = pathname.startsWith("/admin");
    const isCreatorRoute = pathname.startsWith("/creator");

    if (isAdminRoute && user.role !== Role.ADMIN) {
      const fallback = user.role === Role.CREATOR ? "/creator" : "/dashboard";
      router.replace(fallback);
      return;
    }

    if (isCreatorRoute && user.role !== Role.CREATOR && user.role !== Role.ADMIN) {
      router.replace("/dashboard");
      return;
    }

    // Unapproved Creator Security Check: Block locked routes
    if (
      user.role === Role.CREATOR &&
      user.verificationStatus !== CreatorVerificationStatus.APPROVED
    ) {
      const isAllowedCreatorRoute =
        pathname === "/creator" ||
        pathname === "/creator/" ||
        pathname.startsWith("/creator/dashboard") ||
        pathname.startsWith("/creator/settings") ||
        pathname.startsWith("/creator/profile") ||
        pathname.startsWith("/creator/support");

      if (isCreatorRoute && !isAllowedCreatorRoute) {
        router.replace("/creator/dashboard?locked=true");
        return;
      }
    }

    if (pathname === "/dashboard" || pathname === "/dashboard/") {
      if (user.role === Role.CREATOR) {
        router.replace("/creator");
        return;
      }
      if (user.role === Role.ADMIN) {
        router.replace("/admin");
        return;
      }
    }
  }, [isLoading, isAuthenticated, user, pathname, router]);

  // Loading indicator while session is resolving
  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 gap-4">
        <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md animate-pulse">
          <LoadingSpinner size="sm" className="text-white" />
        </div>
        <p className="text-sm font-medium text-slate-500 animate-pulse">
          Authenticating session…
        </p>
      </div>
    );
  }

  // Not authenticated (handled by useEffect redirect)
  if (!isAuthenticated || !user) {
    return null;
  }

  const isAdminRoute = pathname.startsWith("/admin");
  const isCreatorRoute = pathname.startsWith("/creator");

  if (isAdminRoute && user.role !== Role.ADMIN) return null;
  if (isCreatorRoute && user.role !== Role.CREATOR && user.role !== Role.ADMIN) return null;

  if (
    user.role === Role.CREATOR &&
    user.verificationStatus !== CreatorVerificationStatus.APPROVED
  ) {
    const isAllowedCreatorRoute =
      pathname === "/creator" ||
      pathname === "/creator/" ||
      pathname.startsWith("/creator/dashboard") ||
      pathname.startsWith("/creator/settings") ||
      pathname.startsWith("/creator/profile") ||
      pathname.startsWith("/creator/support");

    if (isCreatorRoute && !isAllowedCreatorRoute) {
      return null;
    }
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}
