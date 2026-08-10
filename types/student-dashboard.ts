export interface StudentDashboardData {
  stats: {
    enrolledCourses: number;
    completedCourses: number;
    inProgressCourses: number;
    wishlistCount: number;
    cartCount: number;
    certificatesCount: number;
  };
  continueLearning: {
    enrollmentId: string;
    courseId: string;
    courseTitle: string;
    courseSlug: string;
    thumbnailUrl: string | null;
    categoryName: string;
    progressPercentage: number;
    completedCount: number;
    totalLessons: number;
    nextLesson: {
      id: string;
      title: string;
      order: number;
    } | null;
  } | null;
  progressOverview: {
    totalCompletedLessons: number;
    totalAvailableLessons: number;
    overallProgressPercentage: number;
    courseProgressList: Array<{
      id: string;
      title: string;
      progressPercentage: number;
      completedCount: number;
      totalLessons: number;
    }>;
  };
  myLearningSummary: Array<{
    id: string;
    title: string;
    slug: string;
    thumbnailUrl: string | null;
    categoryName: string;
    creatorId?: string;
    creatorName?: string;
    progressPercentage: number;
    lastLessonId: string | null;
  }>;
  wishlistSummary: {
    count: number;
    items: Array<{
      id: string;
      courseId: string;
      title: string;
      price: number;
      discountPrice: number | null;
      thumbnailUrl: string | null;
      categoryName: string;
    }>;
  };
  cartSummary: {
    count: number;
    totalAmount: number;
    items: Array<{
      id: string;
      courseId: string;
      title: string;
      price: number;
      discountPrice: number | null;
      thumbnailUrl: string | null;
    }>;
  };
  announcements: Array<{
    id: string;
    title: string;
    content: string;
    category: string;
    createdAt: string;
    isImportant?: boolean;
  }>;
  discovery: {
    recommendedCourses: any[];
    trendingCourses: any[];
    newCourses: any[];
    categories: any[];
  };
}
