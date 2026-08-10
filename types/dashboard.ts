import { type LucideIcon } from "lucide-react";
import { Role } from "@/types/auth";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** If true, requires exact pathname match for active state. Otherwise checks prefix match. */
  exact?: boolean;
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

export interface SidebarContextValue {
  /** Whether the desktop/tablet sidebar is collapsed to icon-only mode. */
  isCollapsed: boolean;
  /** Whether the mobile drawer sidebar is open. */
  isMobileOpen: boolean;
  /** Toggle desktop/tablet sidebar collapsed state. */
  toggleCollapsed: () => void;
  /** Toggle mobile drawer open state. */
  toggleMobile: () => void;
  /** Explicitly close mobile drawer. */
  closeMobile: () => void;
}

export interface BreadcrumbItem {
  label: string;
  href: string | null;
}

export { Role };
