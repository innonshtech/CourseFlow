"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Users,
  BookOpen,
  Clock,
  Award,
  ShieldCheck,
  Target,
  ArrowRight,
  Zap,
  Globe,
  Heart,
  TrendingUp,
  Star,
  CheckCircle2,
} from "lucide-react";

export default function PublicAboutPage() {
  const whyChooseFeatures = [
    {
      icon: Users,
      title: "Expert Instructors",
      description:
        "Learn directly from verified domain experts, practitioners, and passionate creators dedicated to student success.",
      bgColor: "bg-blue-50/80 text-blue-600 border border-blue-100",
    },
    {
      icon: BookOpen,
      title: "Industry-Relevant Courses",
      description:
        "Practical, hands-on masterclasses designed around real-world projects and modern workplace demands.",
      bgColor: "bg-indigo-50/80 text-indigo-600 border border-indigo-100",
    },
    {
      icon: Clock,
      title: "Learn at Your Own Pace",
      description:
        "Stream high-definition video lectures and study resources anytime, anywhere, on any device without pressure.",
      bgColor: "bg-emerald-50/80 text-emerald-600 border border-emerald-100",
    },
    {
      icon: Award,
      title: "Certificates of Completion",
      description:
        "Validate your newly acquired skills and showcase verifiable credentials on your resume and LinkedIn profile.",
      bgColor: "bg-amber-50/80 text-amber-600 border border-amber-100",
    },
    {
      icon: Sparkles,
      title: "Affordable Learning",
      description:
        "High-quality education made accessible to everyone with transparent pricing, discounts, and instant course access.",
      bgColor: "bg-purple-50/80 text-purple-600 border border-purple-100",
    },
    {
      icon: ShieldCheck,
      title: "Secure Learning Experience",
      description:
        "Enterprise-grade 256-bit SSL encryption protecting your personal data, payments, and account privacy.",
      bgColor: "bg-cyan-50/80 text-cyan-600 border border-cyan-100",
    },
  ];

  const coreValues = [
    {
      icon: Star,
      title: "Quality Education",
      description: "Rigorous course review standards, structured video modules, and practical downloadable notes.",
      accent: "text-amber-500 bg-amber-50 border-amber-100",
    },
    {
      icon: TrendingUp,
      title: "Continuous Learning",
      description: "Fostering lifelong skill development for students, working professionals, and career transitioners.",
      accent: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Leveraging modern web technologies to deliver high-definition video streaming and interactive tools.",
      accent: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      icon: Target,
      title: "Student Success",
      description: "Prioritizing actionable learning outcomes, job readiness, and portfolio creation above all else.",
      accent: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      icon: Globe,
      title: "Accessibility",
      description: "Removing geographical and financial barriers so anyone, anywhere can gain top-tier knowledge.",
      accent: "text-purple-600 bg-purple-50 border-purple-100",
    },
    {
      icon: Heart,
      title: "Trust & Integrity",
      description: "Building genuine partnerships with creators and maintaining 100% transparency with our community.",
      accent: "text-rose-600 bg-rose-50 border-rose-100",
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-20 py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* ── 1. Hero Section ───────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-b from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-14 border border-slate-800 shadow-xl text-center space-y-6 overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold border border-white/20 shadow-xs">
            <Sparkles className="w-4 h-4 text-blue-300" />
            <span>The Next-Gen Knowledge Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            About Innonsh Edu
          </h1>

          <p className="text-blue-100 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Empowering students and creators through practical, career-focused online education designed for real-world mastery.
          </p>
        </div>
      </section>

      {/* ── 2. Who We Are ─────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-100">
            <Users className="w-3.5 h-3.5 text-blue-600" />
            <span>Who We Are</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Bridging Practical Skills with Real-World Success
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            Innonsh Edu is a modern online learning ecosystem connecting ambitious learners with experienced instructors across multiple domains—including Software Development, UI/UX Design, Data Science, Marketing, and Business Strategy.
          </p>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            We believe traditional education often focuses heavily on theory while leaving students unprepared for actual workplace expectations. Innonsh Edu changes this paradigm by providing hands-on masterclasses, downloadable study resources, and project-based curricula.
          </p>

          <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-bold text-slate-800">
            <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Verified Instructors</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Practical Curricula</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-gradient-to-br from-blue-50 via-slate-50 to-indigo-50 border border-slate-200/80 rounded-3xl p-8 shadow-xs space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-slate-900">Why Learners Trust Innonsh Edu</h3>
            <p className="text-xs text-slate-500 font-medium">Built to elevate every step of your professional journey.</p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
              <span className="font-bold text-slate-900 text-sm block">100% Industry Relevant</span>
              <p className="text-slate-600">Courses structured around current technologies, workplace tools, and real projects.</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-1">
              <span className="font-bold text-slate-900 text-sm block">Creator-First Ecosystem</span>
              <p className="text-slate-600">Empowering verified educators with robust video tools, PDF notes, and audience analytics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Our Mission ────────────────────────────────────────────── */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 space-y-6 relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-blue-300 text-xs font-bold rounded-full border border-white/15">
            <Target className="w-3.5 h-3.5" />
            <span>Our Mission</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Making Quality Education Accessible, Affordable, &amp; Industry-Focused
          </h2>

          <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed font-medium">
            Our mission is simple: to democratize practical learning globally. We aim to break down physical and financial barriers by giving educators an intuitive platform to publish masterclasses and offering students lifetime access to high-impact skills at transparent prices.
          </p>
        </div>
      </section>

      {/* ── 4. Why Choose Innonsh Edu ──────────────────────────────────── */}
      <section className="space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Platform Highlights</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Choose Innonsh Edu?
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Designed for seamless learning, lifetime progress tracking, and verifiable career growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 p-7 shadow-xs hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 space-y-4 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold shrink-0 transition-transform duration-300 group-hover:scale-110 ${feat.bgColor}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 5. Our Values ─────────────────────────────────────────────── */}
      <section className="space-y-10 bg-slate-50/70 border border-slate-200/80 rounded-3xl p-8 sm:p-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
            <Heart className="w-3.5 h-3.5 text-blue-600" />
            <span>Core Principles</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Core Values
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            The fundamental beliefs that guide our product decisions, creator partnerships, and student experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold shrink-0 ${val.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{val.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{val.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 6. Call-to-Action ─────────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 font-medium">
            Join thousands of ambitious students and professionals acquiring new skills on Innonsh Edu.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/courses"
            className="px-6 py-3 bg-white text-blue-700 font-bold text-xs sm:text-sm rounded-xl shadow-md hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
          >
            <span>Explore Courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/register"
            className="px-6 py-3 bg-blue-900/40 border border-white/20 text-white font-bold text-xs sm:text-sm rounded-xl hover:bg-blue-900/60 transition-colors inline-flex items-center gap-2"
          >
            <span>Join Innonsh Edu</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
