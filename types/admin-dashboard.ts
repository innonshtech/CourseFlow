export interface AdminPlatformOverview {
  stats: {
    totalUsers: number;
    totalStudents: number;
    totalCreators: number;
    totalCourses: number;
    publishedCourses: number;
    totalEnrollments: number;
    totalRevenue: number;
    averageRating?: number;
  };
  platformHealth?: {
    pendingCreatorApprovals: number;
    pendingCourseApprovals: number;
    rejectedCourses: number;
    suspendedCreators: number;
    supportTickets: number;
    communityPosts: number;
  };
  revenueSummary: Array<{
    label: string;
    revenue: number;
    ordersCount: number;
  }>;
  userStatistics: {
    studentsCount: number;
    creatorsCount: number;
    adminsCount: number;
  };
  topCategories: Array<{
    id: string;
    name: string;
    coursesCount: number;
    enrollmentsCount: number;
  }>;
  topCourses: Array<{
    id: string;
    title: string;
    creatorName: string;
    totalStudents: number;
    revenue: number;
    averageRating: number;
  }>;
  recentActivity: Array<{
    id: string;
    type: "REGISTRATION" | "ENROLLMENT" | "COURSE_PUBLISHED";
    title: string;
    subtitle: string;
    createdAt: Date;
  }>;
}
