export interface CreatorAnalyticsSummary {
  overview: {
    totalCourses: number;
    publishedCourses: number;
    draftCourses: number;
    totalStudentsEnrolled: number;
    totalRevenue: number;
    totalReviews: number;
    averageRating: number;
  };
  courseBreakdown: Array<{
    id: string;
    title: string;
    slug: string;
    thumbnailUrl: string | null;
    price: number;
    discountPrice: number | null;
    isPublished: boolean;
    categoryName: string;
    revenue: number;
    enrollmentsCount: number;
    reviewsCount: number;
    averageRating: number;
    completionRate: number;
    lessonsCount?: number;
    lastEnrollmentDate: Date | null;
    enrolledStudents: Array<{
      id: string;
      userId: string;
      name: string;
      email: string;
      profileImage: string | null;
      enrolledAt: Date;
      lastActivity: Date;
      progressPercent: number;
      status: "In Progress" | "Completed";
    }>;
  }>;
  topPerformingCourses: Array<{
    id: string;
    title: string;
    revenue: number;
    enrollmentsCount: number;
    averageRating: number;
    thumbnailUrl: string | null;
  }>;
  recentPayments: Array<{
    id: string;
    paymentId: string | null;
    amount: number;
    status: string;
    courseTitle: string;
    studentName: string;
    studentEmail: string;
    createdAt: Date;
  }>;
  recentEnrollments: Array<{
    id: string;
    studentName: string;
    studentEmail: string;
    studentImage: string | null;
    courseTitle: string;
    enrolledAt: Date;
  }>;
  charts: {
    revenueTrend: Array<{ label: string; revenue: number; ordersCount: number }>;
    enrollmentsTrend: Array<{ label: string; enrollments: number }>;
    popularCourses: Array<{ title: string; enrollments: number; revenue: number }>;
    categoryDistribution: Array<{ categoryName: string; count: number; percentage: number }>;
  };
}
