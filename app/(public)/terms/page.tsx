"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 font-sans text-slate-800">
      <div className="flex items-center justify-between border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Legal & Policy
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight pt-2">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last updated: August 4, 2026 | Platform: Innonsh Edu
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Home
        </Link>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-2xs space-y-6 text-xs sm:text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            1. Agreement to Terms
          </h2>
          <p className="text-slate-600">
            By accessing or using the <strong>Innonsh Edu</strong> platform, web application, or associated services, you agree to be bound by these Terms of Service. If you do not agree, please discontinue use of the platform immediately.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. User Accounts & Responsibilities</h2>
          <p className="text-slate-600">
            Users registering as Students or Course Creators on Innonsh Edu are responsible for maintaining the confidentiality of their credentials and account security. You agree to provide accurate and complete registration information.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Intellectual Property & Course Access</h2>
          <p className="text-slate-600">
            All course content, video masterclasses, downloadable PDFs, and curriculum materials hosted on Innonsh Edu remain the intellectual property of their respective creators or Innonsh Edu. Purchasing a course grants you a personal, non-transferable, non-exclusive license for personal learning.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">4. Creator Obligations & Earnings</h2>
          <p className="text-slate-600">
            Creators publishing masterclasses on Innonsh Edu represent that all submitted materials comply with applicable copyright laws. Innonsh Edu processes creator earnings and payouts according to verified order completions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">5. Contact Support</h2>
          <p className="text-slate-600">
            For questions regarding these Terms, please reach out to our team at{" "}
            <a href="mailto:support@innonshedu.com" className="text-blue-600 font-bold hover:underline">
              support@innonshedu.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
