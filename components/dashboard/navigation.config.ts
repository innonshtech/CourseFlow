import {
  LayoutDashboard,
  Users,
  UserCheck,
  Layers,
  BookOpen,
  ShoppingCart,
  CreditCard,
  BarChart3,
  Settings,
  GraduationCap,
  PlusSquare,
  Heart,
  DollarSign,
  User,
  type LucideIcon,
} from "lucide-react";
import { Role, CreatorVerificationStatus } from "@/types/auth";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** If true, only exact match triggers active state. Default: prefix match. */
  exact?: boolean;
  badge?: string;
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

// ─────────────────────────────────────────────────────────────────────────────
// ADMIN Navigation
// ─────────────────────────────────────────────────────────────────────────────
const adminNavGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    title: "Management",
    items: [
      { label: "Users", href: "/admin/users", icon: Users },
      { label: "Categories", href: "/admin/categories", icon: Layers },
      { label: "Courses", href: "/admin/courses", icon: BookOpen },
    ],
  },
  {
    title: "Finance",
    items: [
      { label: "Payments", href: "/admin/payments", icon: CreditCard },
      { label: "Coupons", href: "/admin/coupons", icon: DollarSign },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CREATOR Navigation
// ─────────────────────────────────────────────────────────────────────────────
const creatorNavGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/creator/dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    title: "Courses",
    items: [
      { label: "My Courses", href: "/creator/courses", icon: BookOpen },
      { label: "Create Course", href: "/creator/courses/new", icon: PlusSquare },
    ],
  },
  {
    title: "Audience",
    items: [
      { label: "Analytics", href: "/creator/analytics", icon: BarChart3 },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// STUDENT Navigation
// ─────────────────────────────────────────────────────────────────────────────
const studentNavGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    title: "Learning",
    items: [
      { label: "My Courses", href: "/student/my-learning", icon: BookOpen },
      { label: "Wishlist", href: "/student/wishlist", icon: Heart },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Settings", href: "/student/settings", icon: Settings },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Lookup by role
// ─────────────────────────────────────────────────────────────────────────────

export const NAV_CONFIG: Record<Role, NavGroup[]> = {
  [Role.ADMIN]: adminNavGroups,
  [Role.CREATOR]: creatorNavGroups,
  [Role.STUDENT]: studentNavGroups,
};

/** Returns nav groups for a given role */
export function getNavGroups(role: Role): NavGroup[] {
  return NAV_CONFIG[role] || NAV_CONFIG[Role.STUDENT];
}

/** Returns the flat list of nav items for a given role */
export function getNavItems(role: Role): NavItem[] {
  return getNavGroups(role).flatMap((g) => g.items);
}
