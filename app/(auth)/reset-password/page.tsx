"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, KeyRound, ArrowLeft } from "lucide-react";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/Button";

function ResetPasswordPageContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [isVerifying, setIsVerifying] = useState(true);
  const [isValidToken, setIsValidToken] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setIsVerifying(false);
      setIsValidToken(false);
      setErrorMessage("No password reset token was provided in the link.");
      return;
    }

    setIsVerifying(true);
    fetch(`/api/auth/verify-reset-token?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        const json = await res.json();
        if (res.ok && json.data?.valid) {
          setIsValidToken(true);
        } else {
          setIsValidToken(false);
          setErrorMessage(json.error?.message || json.message || "Invalid or expired reset link.");
        }
      })
      .catch(() => {
        setIsValidToken(false);
        setErrorMessage("Unable to verify reset link. Please try again.");
      })
      .finally(() => {
        setIsVerifying(false);
      });
  }, [token]);

  if (isVerifying) {
    return (
      <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 text-center space-y-4">
        <LoadingSpinner size="lg" className="text-blue-600 mx-auto" />
        <p className="text-sm font-semibold text-slate-600 animate-pulse">
          Verifying password reset link...
        </p>
      </div>
    );
  }

  if (!isValidToken || !token) {
    return (
      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto border border-red-100">
          <AlertCircle className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">Invalid or Expired Link</h1>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            {errorMessage || "This password reset link is invalid or has expired. Please request a new one."}
          </p>
        </div>

        <div className="pt-2 space-y-3">
          <Link href="/forgot-password" className="block">
            <Button size="lg" fullWidth className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-600/20">
              Request New Reset Link
            </Button>
          </Link>

          <Link href="/login" className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-blue-600 transition-colors gap-1.5 pt-2">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6">
      {/* Header */}
      <div className="space-y-1.5 text-center">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2 border border-blue-100 shadow-2xs">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Reset Password
        </h1>
        <p className="text-sm text-slate-500">
          Choose a new, strong password for your Innonsh Edu account.
        </p>
      </div>

      {/* Reset Password Form */}
      <ResetPasswordForm token={token} />
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size="lg" className="text-blue-600" />
        </div>
      }
    >
      <ResetPasswordPageContent />
    </Suspense>
  );
}
