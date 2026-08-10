"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/Button";
import { ShieldAlert } from "lucide-react";

export interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

export function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      const loginUrl = `/login?callbackUrl=${encodeURIComponent(pathname)}`;
      router.replace(loginUrl);
    }
  }, [isLoading, isAuthenticated, pathname, router]);

  // Loading state skeleton
  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 text-slate-900">
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner size="lg" className="text-blue-600" />
          <p className="text-sm font-medium text-slate-500 animate-pulse">
            Verifying authentication session...
          </p>
        </div>
      </div>
    );
  }

  // Unauthenticated user
  if (!isAuthenticated || !user) {
    return null;
  }

  // Role authorization check
  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-6 text-slate-900">
        <div className="max-w-md w-full p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-4 shadow-xl">
          <div className="h-12 w-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Access Denied</h2>
          <p className="text-sm text-slate-500">
            You do not have permission to view this page. Required role:{" "}
            <span className="font-semibold text-slate-800">
              {allowedRoles.join(", ")}
            </span>
          </p>
          <div className="pt-2">
            <Button
              variant="primary"
              fullWidth
              onClick={() => {
                const target =
                  user.role === Role.ADMIN
                    ? "/admin"
                    : user.role === Role.CREATOR
                    ? "/creator"
                    : "/dashboard";
                router.replace(target);
              }}
            >
              Return to Your Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
