"use client";

import React, { Suspense } from "react";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

function ForgotPasswordPageContent() {
  return (
    <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6">
      {/* Header */}
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Forgot Password?
        </h1>
        <p className="text-sm text-slate-500">
          Enter your registered email address and we&apos;ll send you a link to reset your password.
        </p>
      </div>

      {/* Forgot Password Form */}
      <ForgotPasswordForm />
    </div>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size="lg" className="text-blue-600" />
        </div>
      }
    >
      <ForgotPasswordPageContent />
    </Suspense>
  );
}
