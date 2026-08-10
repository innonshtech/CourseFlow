import {
  LayoutDashboard,
  Compass,
  Tag,
  GraduationCap,
  Heart,
  ShoppingCart,
  Receipt,
  History,
  User,
  Settings,
  BookOpen,
  PlusCircle,
  Video,
  Users,
  BarChart3,
  DollarSign,
  BookMarked,
  UserCheck,
  CreditCard,
  Ticket,
  FileBarChart,
  HelpCircle,
  Megaphone,
} from "lucide-react";
import { Role, CreatorVerificationStatus } from "@/types/auth";
import { NavGroup, NavItem } from "@/types/dashboard";

/**
 * Complete Role-Based Sidebar Navigation Configuration
 * Contains all navigation items for Student, Creator, and Admin roles.
 */
export const SIDEBAR_NAV_CONFIG: Record<Role, NavGroup[]> = {
  [Role.STUDENT]: [
    {
      title: "Overview",
      items: [
        {
          label: "Dashboard",
          href: "/student/dashboard",
          icon: LayoutDashboard,
          exact: true,
        },
      ],
    },
    {
      title: "Explore & Learn",
      items: [
        {
          label: "Browse Courses",
          href: "/dashboard/courses",
          icon: Compass,
        },
        {
          label: "Categories",
          href: "/dashboard/categories",
          icon: Tag,
        },
        {
          label: "Creators",
          href: "/student/creators",
          icon: Users,
        },
        {
          label: "My Learning",
          href: "/dashboard/my-learning",
          icon: GraduationCap,
        },
        {
          label: "Community",
          href: "/dashboard/community",
          icon: Megaphone,
        },
      ],
    },
    {
      title: "Shop & Activity",
      items: [
        {
          label: "Wishlist",
          href: "/dashboard/wishlist",
          icon: Heart,
        },
        {
          label: "Cart",
          href: "/dashboard/cart",
          icon: ShoppingCart,
        },
        {
          label: "Purchased Courses",
          href: "/dashboard/purchases",
          icon: Receipt,
        },
        {
          label: "Watch History",
          href: "/dashboard/history",
          icon: History,
        },
      ],
    },
    {
      title: "Account",
      items: [
        {
          label: "Help & Support",
          href: "/dashboard/support",
          icon: HelpCircle,
        },
        {
          label: "Settings",
          href: "/dashboard/settings",
          icon: Settings,
        },
      ],
    },
  ],

  [Role.CREATOR]: [
    {
      title: "Overview",
      items: [
        {
          label: "Dashboard",
          href: "/creator/dashboard",
          icon: LayoutDashboard,
          exact: true,
        },
      ],
    },
    {
      title: "Content & Courses",
      items: [
        {
          label: "My Courses",
          href: "/creator/courses",
          icon: BookOpen,
          exact: true,
        },
        {
          label: "Community",
          href: "/creator/community",
          icon: Megaphone,
        },
        {
          label: "Create Course",
          href: "/creator/courses/new",
          icon: PlusCircle,
        },
        {
          label: "Lessons",
          href: "/creator/lessons",
          icon: Video,
        },
      ],
    },
    {
      title: "Management & Business",
      items: [
        {
          label: "Students",
          href: "/creator/students",
          icon: Users,
        },
        {
          label: "Analytics",
          href: "/creator/analytics",
          icon: BarChart3,
        },
        {
          label: "Earnings",
          href: "/creator/earnings",
          icon: DollarSign,
        },
      ],
    },
    {
      title: "Account",
      items: [
        {
          label: "Help & Support",
          href: "/creator/support",
          icon: HelpCircle,
        },
        {
          label: "Settings",
          href: "/creator/settings",
          icon: Settings,
        },
      ],
    },
  ],

  [Role.ADMIN]: [
    {
      title: "Overview",
      items: [
        {
          label: "Dashboard",
          href: "/admin/dashboard",
          icon: LayoutDashboard,
          exact: true,
        },
      ],
    },
    {
      title: "Platform Management",
      items: [
        {
          label: "Categories",
          href: "/admin/categories",
          icon: Tag,
        },
        {
          label: "Courses",
          href: "/admin/courses",
          icon: BookMarked,
        },
        {
          label: "Creators",
          href: "/admin/creators",
          icon: UserCheck,
        },
        {
          label: "Students",
          href: "/admin/students",
          icon: Users,
        },
      ],
    },
    {
      title: "Business & Finance",
      items: [
        {
          label: "Payments",
          href: "/admin/payments",
          icon: CreditCard,
        },
        {
          label: "Coupons",
          href: "/admin/coupons",
          icon: Ticket,
        },
        {
          label: "Reports",
          href: "/admin/reports",
          icon: FileBarChart,
        },
      ],
    },
    {
      title: "Account",
      items: [
        {
          label: "Settings",
          href: "/admin/settings",
          icon: Settings,
        },
      ],
    },
  ],
};

/**
 * Retrieves the navigation groups for a specified role.
 */
export function getNavGroups(role: Role): NavGroup[] {
  return SIDEBAR_NAV_CONFIG[role] || SIDEBAR_NAV_CONFIG[Role.STUDENT];
}

/**
 * Retrieves all flat navigation items for a specified role.
 */
export function getNavItems(role: Role): NavItem[] {
  return getNavGroups(role).flatMap((group) => group.items);
}
