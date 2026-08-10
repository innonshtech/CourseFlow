"use client";

import React from "react";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 font-sans text-slate-800">
      <div className="flex items-center justify-between border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            Privacy & Protection
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight pt-2">
            Privacy Policy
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
            <Lock className="w-5 h-5 text-emerald-600" />
            1. Information We Collect
          </h2>
          <p className="text-slate-600">
            At <strong>Innonsh Edu</strong>, we respect your privacy. We collect personal data necessary to operate our learning marketplace, such as your full name, email address, profile information, course enrollments, and payment transactional records.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. How We Use Your Information</h2>
          <p className="text-slate-600">
            Your data is used to personalize your learning dashboard, grant course access, process payment checkouts securely via Razorpay, deliver notifications, and improve the overall Innonsh Edu experience. We never sell your personal data to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Data Security & Storage</h2>
          <p className="text-slate-600">
            Innonsh Edu employs industry-standard encryption, secure authentication tokens, and protected database storage to safeguard user information against unauthorized access.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">4. Privacy Inquiries</h2>
          <p className="text-slate-600">
            If you have questions or requests regarding your personal data on Innonsh Edu, please contact our privacy compliance team at{" "}
            <a href="mailto:privacy@innonshedu.com" className="text-emerald-600 font-bold hover:underline">
              privacy@innonshedu.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
