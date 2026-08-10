"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { paymentClientService } from "@/services/payment";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";

interface EnrollmentContextType {
  enrolledCourseIds: Set<string>;
  isLoading: boolean;
  isEnrolled: (courseId: string) => boolean;
  refreshEnrollments: () => Promise<void>;
}

const EnrollmentContext = createContext<EnrollmentContextType | undefined>(undefined);

export function EnrollmentProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const isStudent = isAuthenticated && user?.role === Role.STUDENT;

  const fetchEnrollments = useCallback(async () => {
    if (!isStudent) {
      setEnrolledCourseIds(new Set());
      return;
    }
    setIsLoading(true);
    try {
      const res = await paymentClientService.getStudentEnrollments();
      if (res.success && res.data?.items) {
        const ids = new Set(res.data.items.map((item) => item.course.id));
        setEnrolledCourseIds(ids);
      }
    } catch {
      // Fail quietly if unauthenticated or network error
    } finally {
      setIsLoading(false);
    }
  }, [isStudent]);

  useEffect(() => {
    fetchEnrollments();
  }, [fetchEnrollments]);

  const isEnrolled = useCallback(
    (courseId: string) => {
      if (!courseId) return false;
      return enrolledCourseIds.has(courseId);
    },
    [enrolledCourseIds]
  );

  const value = useMemo(
    () => ({
      enrolledCourseIds,
      isLoading,
      isEnrolled,
      refreshEnrollments: fetchEnrollments,
    }),
    [enrolledCourseIds, isLoading, isEnrolled, fetchEnrollments]
  );

  return <EnrollmentContext.Provider value={value}>{children}</EnrollmentContext.Provider>;
}

export function useEnrollmentContext(): EnrollmentContextType {
  const ctx = useContext(EnrollmentContext);
  if (!ctx) {
    return {
      enrolledCourseIds: new Set<string>(),
      isLoading: false,
      isEnrolled: () => false,
      refreshEnrollments: async () => {},
    };
  }
  return ctx;
}
