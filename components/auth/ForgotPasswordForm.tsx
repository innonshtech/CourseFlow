"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, AlertCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import { forgotPasswordSchema, ForgotPasswordInput } from "@/validators/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    setIsLoading(true);
    setServerError(null);
    setSuccessMessage(null);

    const trimmedEmail = data.email.trim();

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const json = await response.json();

      if (!response.ok) {
        let msg = "Something went wrong. Please try again.";
        if (json.message && json.message !== "Validation error") {
          msg = json.message;
        } else if (Array.isArray(json.error) && json.error[0]?.message) {
          msg = json.error[0].message;
        } else if (typeof json.error === "string") {
          msg = json.error;
        }
        throw new Error(msg);
      }

      setSuccessMessage(
        json.message || "A password reset link has been sent to your registered email address."
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setServerError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Success Notification Box */}
      {successMessage ? (
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 space-y-3">
          <div className="flex items-center gap-2.5 font-bold text-sm text-emerald-900">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Reset Link Sent</span>
          </div>
          <p className="text-xs leading-relaxed text-emerald-700 font-medium">
            {successMessage}
          </p>
          <p className="text-[11px] text-slate-500 pt-2 border-t border-emerald-100 font-medium">
            Please check your email inbox and spam folder. The link will expire in 1 hour.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          {/* Server Error Banner */}
          {serverError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2 leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{serverError}</span>
            </div>
          )}

          {/* Email Input */}
          <Input
            label="Email Address"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            required
            leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
            error={errors.email?.message}
            {...register("email")}
          />

          {/* Send Reset Link Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md shadow-blue-600/20"
          >
            Send Reset Link
          </Button>
        </form>
      )}

      {/* Return to Sign In Link */}
      <div className="pt-4 border-t border-slate-100 text-center">
        <Link
          href="/login"
          className="inline-flex items-center justify-center text-xs font-bold text-slate-600 hover:text-blue-600 transition-colors gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
        </Link>
      </div>
    </div>
  );
}
