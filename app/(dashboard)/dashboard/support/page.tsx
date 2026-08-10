"use client";

import React from "react";
import { HelpSupportView, FAQItem, ResourceItem } from "@/components/support/HelpSupportView";
import { Compass, FileText, CheckCircle2, Award } from "lucide-react";

const studentFaqs: FAQItem[] = [
  {
    question: "How do I resume my course?",
    answer:
      "You can resume your course directly from your Student Dashboard or the 'My Learning' page by clicking the 'Continue Learning' or 'Resume Learning' button on any enrolled course card.",
  },
  {
    question: "How do I download course notes?",
    answer:
      "Inside the course learning workspace, check the lesson details or resources section to download attached PDF study materials and lecture notes.",
  },
  {
    question: "How do I contact a creator?",
    answer:
      "Visit the 'Creators' directory from your sidebar or click the instructor name on any course details page to view their public profile and contact details.",
  },
  {
    question: "Why is my payment not reflected?",
    answer:
      "Payments processed via Razorpay update instantly. If your enrollment is delayed, check your transaction email or refresh your 'Purchased Courses' page. Contact support if the issue persists after 15 minutes.",
  },
  {
    question: "How is course progress tracked?",
    answer:
      "Course progress updates automatically in real-time as you complete lessons or toggle the lesson completion checkbox inside the learning player workspace.",
  },
];

const studentCategories = [
  "General Inquiry",
  "Technical Issue",
  "Billing & Payments",
  "Course Content",
  "Account & Settings",
];

const studentResources: ResourceItem[] = [
  {
    title: "Getting Started",
    description:
      "Quick guide to navigating your student dashboard, finding top courses, and setting up your profile.",
    icon: Compass,
  },
  {
    title: "Learning Guide",
    description:
      "Tips and strategies for effective online learning, note-taking, and managing course schedules.",
    icon: FileText,
  },
  {
    title: "Course Completion",
    description:
      "Instructions on completing all required modules, quizzes, and tracking overall progress.",
    icon: CheckCircle2,
  },
  {
    title: "Certificates",
    description:
      "Learn how to earn and download your verifiable completion certificates upon finishing courses.",
    icon: Award,
  },
];

export default function StudentHelpSupportPage() {
  return (
    <HelpSupportView
      role="STUDENT"
      faqs={studentFaqs}
      categories={studentCategories}
      resources={studentResources}
    />
  );
}
