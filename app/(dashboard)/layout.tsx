import React from "react";
import { DashboardAuthGate } from "@/components/dashboard/DashboardAuthGate";

export const metadata = {
  title: {
    template: "%s | Innonsh Edu",
    default: "Dashboard | Innonsh Edu",
  },
};

interface DashboardRootLayoutProps {
  children: React.ReactNode;
}

/**
 * Shared layout for all dashboard routes:
 * /admin/**, /creator/**, /dashboard/**
 *
 * This is a Server Component (no "use client").
 * The auth gate and DashboardLayout are Client Components rendered inside.
 */
export default function DashboardRootLayout({ children }: DashboardRootLayoutProps) {
  return <DashboardAuthGate>{children}</DashboardAuthGate>;
}
