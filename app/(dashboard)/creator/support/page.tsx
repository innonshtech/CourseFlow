"use client";

import React from "react";
import { HelpSupportView, FAQItem, ResourceItem } from "@/components/support/HelpSupportView";
import { ShieldCheck, Video, FileText, Zap } from "lucide-react";

const creatorFaqs: FAQItem[] = [
  {
    question: "How do I create a course?",
    answer:
      "Navigate to 'My Courses' or 'Create Course' in your Creator Dashboard sidebar, fill in the course title, category, description, and pricing to initiate a new draft.",
  },
  {
    question: "How do I upload lessons?",
    answer:
      "Inside your course management editor, click 'Add Lesson' to upload video masterclasses, attach PDF resources, set order numbers, and save.",
  },
  {
    question: "How are earnings calculated?",
    answer:
      "Earnings are calculated based on your course sales minus platform transaction fees and coupon discounts. You can view detailed breakdowns in the Analytics and Earnings sections.",
  },
  {
    question: "How does creator verification work?",
    answer:
      "Platform administrators review submitted creator applications. Upon verification approval, your creator status becomes active and full publishing privileges are unlocked.",
  },
  {
    question: "When do I receive payouts?",
    answer:
      "Creator payouts are processed on a recurring schedule to your verified bank account or Razorpay route after monthly clearing periods.",
  },
];

const creatorCategories = [
  "Course Creation",
  "Video Upload & Encoding",
  "Earnings & Payouts",
  "Creator Verification",
  "Account & Settings",
];

const creatorResources: ResourceItem[] = [
  {
    title: "Creator Guidelines",
    description:
      "Essential guidelines for maintaining high-quality course content, audio clarity, and curriculum structure.",
    icon: ShieldCheck,
  },
  {
    title: "Course Publishing Guide",
    description:
      "Step-by-step instructions on structuring modules, setting prices, and launching masterclasses.",
    icon: Video,
  },
  {
    title: "Content Policy",
    description:
      "Platform standards regarding copyright compliance, appropriate materials, and intellectual property.",
    icon: FileText,
  },
  {
    title: "Best Practices",
    description:
      "Proven tips to engage students, optimize video resolution, respond to queries, and boost enrollments.",
    icon: Zap,
  },
];

export default function CreatorHelpSupportPage() {
  return (
    <HelpSupportView
      role="CREATOR"
      faqs={creatorFaqs}
      categories={creatorCategories}
      resources={creatorResources}
    />
  );
}
