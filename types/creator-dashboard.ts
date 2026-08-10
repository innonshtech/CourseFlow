export interface CreatorDashboardData {
  stats: {
    totalCourses: number;
    publishedCourses: number;
    draftCourses: number;
    totalStudents: number;
    totalRevenue: number;
    averageRating: number;
    totalPosts?: number;
    totalReviews?: number;
  };
  revenueOverview: Array<{
    label: string;
    revenue: number;
    ordersCount: number;
  }>;
  recentEnrollments: Array<{
    id: string;
    studentName: string;
    studentEmail: string;
    studentImage: string | null;
    courseTitle: string;
    enrolledAt: Date;
  }>;
  topPerformingCourses: Array<{
    id: string;
    title: string;
    thumbnailUrl: string | null;
    enrolledCount: number;
    revenue: number;
    averageRating: number;
  }>;
  recentReviews: Array<{
    id: string;
    studentName: string;
    studentImage: string | null;
    courseTitle: string;
    rating: number;
    comment: string | null;
    createdAt: Date;
  }>;
}
