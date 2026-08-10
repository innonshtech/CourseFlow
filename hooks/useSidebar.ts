"use client";

import { useSidebarContext } from "@/context/SidebarContext";
import { SidebarContextValue } from "@/types/dashboard";

/**
 * Custom hook to access sidebar state and control handlers.
 */
export function useSidebar(): SidebarContextValue {
  return useSidebarContext();
}
