"use client";

import React from "react";
import { SidebarProvider, useSidebarContext } from "@/context/SidebarContext";
import { PageTitleProvider } from "@/context/PageTitleContext";
import { EnrollmentProvider } from "@/context/EnrollmentContext";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { MobileSidebar } from "@/components/dashboard/MobileSidebar";
import { Navbar } from "@/components/dashboard/Navbar";
import { cn } from "@/lib/utils";

interface DashboardLayoutContentProps {
  children: React.ReactNode;
}

function DashboardLayoutContent({ children }: DashboardLayoutContentProps) {
  const { isCollapsed } = useSidebarContext();

  return (
    <div className="min-h-screen bg-slate-50/60 font-sans antialiased selection:bg-blue-500 selection:text-white">
      {/* Fixed Desktop/Tablet Sidebar */}
      <Sidebar />

      {/* Mobile Drawer Overlay Sidebar */}
      <MobileSidebar />

      {/* Main Container */}
      <div
        className={cn(
          "flex flex-col min-h-screen transition-all duration-200 ease-in-out",
          isCollapsed ? "md:pl-20" : "md:pl-64"
        )}
      >
        {/* Fixed Header */}
        <Navbar />

        {/* Scrollable Main Content */}
        <main
          id="main-dashboard-content"
          className="flex-1 pt-20 sm:pt-24 px-4 sm:px-6 md:px-8 pb-8 sm:pb-12 max-w-7xl w-full mx-auto"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <PageTitleProvider>
        <EnrollmentProvider>
          <DashboardLayoutContent>{children}</DashboardLayoutContent>
        </EnrollmentProvider>
      </PageTitleProvider>
    </SidebarProvider>
  );
}
