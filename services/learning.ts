import axios from "axios";
import { ApiResponse } from "@/types/api";
import { Course } from "@/types/course";

export interface MyLearningCourseItem {
  enrollmentId: string;
  enrolledAt: string;
  lastLessonId: string | null;
  progressPercentage: number;
  completedLessonsCount: number;
  totalLessons: number;
  nextLesson: {
    id: string;
    title: string;
    order: number;
  } | null;
  course: Course;
}

export interface MyLearningResponse {
  items: MyLearningCourseItem[];
  count: number;
  continueLearning: MyLearningCourseItem | null;
  completedCourses: MyLearningCourseItem[];
  inProgressCourses: MyLearningCourseItem[];
}

export interface LearningLessonItem {
  id: string;
  title: string;
  description: string | null;
  duration: number | null;
  order: number;
  isPreview: boolean;
  isPublished: boolean;
  hasAccess: boolean;
  videoUrl: string;
  pdfUrl: string | null;
}

export interface CourseLearningDetailsResponse {
  course: Course;
  lessons: LearningLessonItem[];
  isEnrolled: boolean;
  lastLessonId: string | null;
  completedLessonIds: string[];
  progressPercentage: number;
  totalLessons: number;
}

export interface AuthorizedLessonResponse {
  lesson: {
    id: string;
    title: string;
    description: string | null;
    videoUrl: string;
    pdfUrl: string | null;
    duration: number | null;
    order: number;
    isPreview: boolean;
    courseId: string;
    createdAt: string;
  };
  course: {
    id: string;
    title: string;
    slug: string;
    creator: {
      id: string;
      name: string;
      profileImage: string | null;
    } | null;
  };
  isEnrolled: boolean;
  isCompleted: boolean;
  prevLessonId: string | null;
  nextLessonId: string | null;
}

export interface ToggleProgressResponse {
  lessonId: string;
  isCompleted: boolean;
  completedCount: number;
  totalLessons: number;
  progressPercentage: number;
}

class LearningClientService {
  /**
   * Get student's enrolled courses with progress
   */
  async getMyLearning(): Promise<ApiResponse<MyLearningResponse>> {
    const response = await axios.get<ApiResponse<MyLearningResponse>>("/api/my-learning");
    return response.data;
  }

  /**
   * Get course learning workspace details & lessons
   */
  async getCourseLearningDetails(courseId: string): Promise<ApiResponse<CourseLearningDetailsResponse>> {
    const response = await axios.get<ApiResponse<CourseLearningDetailsResponse>>(
      `/api/enrollments/${courseId}`
    );
    return response.data;
  }

  /**
   * Get authorized single lesson
   */
  async getLesson(lessonId: string): Promise<ApiResponse<AuthorizedLessonResponse>> {
    const response = await axios.get<ApiResponse<AuthorizedLessonResponse>>(
      `/api/lessons/${lessonId}`
    );
    return response.data;
  }

  /**
   * Toggle lesson completion status
   */
  async toggleProgress(lessonId: string): Promise<ApiResponse<ToggleProgressResponse>> {
    const response = await axios.post<ApiResponse<ToggleProgressResponse>>(
      `/api/lessons/${lessonId}/progress`
    );
    return response.data;
  }
}

export const learningClientService = new LearningClientService();
