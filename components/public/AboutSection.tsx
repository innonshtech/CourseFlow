"use client";

import React from "react";
import {
  Sparkles,
  Users,
  BookOpen,
  Clock,
  Award,
  ShieldCheck,
  CheckCircle2,
  Zap,
  Lock,
  FileText,
  Target,
} from "lucide-react";

export function AboutSection() {
  const features = [
    {
      icon: Users,
      title: "Expert Instructors",
      description:
        "Learn directly from verified domain experts, practitioners, and passionate creators dedicated to student success.",
      iconBg: "bg-blue-50/80 text-blue-600 border border-blue-100",
    },
    {
      icon: BookOpen,
      title: "Industry-Relevant Courses",
      description:
        "Practical, hands-on masterclasses designed around real-world projects and modern workplace demands.",
      iconBg: "bg-indigo-50/80 text-indigo-600 border border-indigo-100",
    },
    {
      icon: Clock,
      title: "Learn at Your Own Pace",
      description:
        "Stream high-definition video lectures and study resources anytime, anywhere, on any device without pressure.",
      iconBg: "bg-emerald-50/80 text-emerald-600 border border-emerald-100",
    },
    {
      icon: Award,
      title: "Certificates of Completion",
      description:
        "Validate your newly acquired skills and showcase verifiable credentials on your resume and LinkedIn profile.",
      iconBg: "bg-amber-50/80 text-amber-600 border border-amber-100",
    },
    {
      icon: Sparkles,
      title: "Affordable Learning",
      description:
        "High-quality education made accessible to everyone with transparent pricing, discounts, and instant course access.",
      iconBg: "bg-purple-50/80 text-purple-600 border border-purple-100",
    },
    {
      icon: ShieldCheck,
      title: "Lifetime Course Access",
      description:
        "Enrolled courses and supplementary PDF study notes remain available in your personal library forever.",
      iconBg: "bg-cyan-50/80 text-cyan-600 border border-cyan-100",
    },
  ];

  const whyChoosePoints = [
    {
      icon: Zap,
      title: "Practical Skill Building",
      desc: "Project-driven curricula focused on actionable, job-ready skills rather than pure theory.",
    },
    {
      icon: Lock,
      title: "Enterprise-Grade Security",
      desc: "Protected by SSL encryption to ensure your data, payments, and account security remain safe.",
    },
    {
      icon: FileText,
      title: "Rich Study Resources",
      desc: "Downloadable PDF notes, source files, and reference materials attached directly to video lessons.",
    },
    {
      icon: Target,
      title: "Tailored for Growth",
      desc: "Specifically engineered for university students, career transitioners, and lifelong learners.",
    },
  ];

  return (
    <section
      id="about"
      className="py-12 sm:py-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-t border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* ── Section Header ───────────────────────────────────────────── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>About Innonsh Edu</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Empowering Modern Learners &amp; Educators Worldwide
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Innonsh Edu is a next-generation online learning marketplace designed to bridge the gap between practical skills and real-world success. We empower top creators to publish high-impact courses and provide students with career-focused education anytime, anywhere.
          </p>
        </div>

        {/* ── 6 Feature Cards Grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 p-7 shadow-xs hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 space-y-4 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold shrink-0 transition-transform duration-300 group-hover:scale-110 ${item.iconBg}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Why Choose Innonsh Edu? Subsection ───────────────────────── */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 space-y-8 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 text-center space-y-2 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Why Choose Innonsh Edu?
            </h3>
            <p className="text-xs sm:text-sm text-blue-200 font-medium">
              Built from the ground up for quality, flexibility, and measurable learning outcomes.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoosePoints.map((pt, idx) => {
              const Icon = pt.icon;
              return (
                <div key={idx} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-5 space-y-3 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 text-blue-300 flex items-center justify-center font-bold shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">{pt.title}</h4>
                    <p className="text-xs text-blue-100/80 leading-relaxed font-medium">{pt.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
