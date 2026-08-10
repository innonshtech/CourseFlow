"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Check, X, ShieldCheck } from "lucide-react";
import { resetPasswordSchema, ResetPasswordInput } from "@/validators/auth";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";

interface ResetPasswordFormProps {
  token: string;
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      token,
      password: "",
      confirmPassword: "",
    },
  });

  const passwordValue = watch("password") || "";

  // Password strength checklist calculations
  const hasMinLength = passwordValue.length >= 8;
  const hasUppercase = /[A-Z]/.test(passwordValue);
  const hasLowercase = /[a-z]/.test(passwordValue);
  const hasNumber = /\d/.test(passwordValue);

  const strengthScore = [hasMinLength, hasUppercase, hasLowercase, hasNumber].filter(Boolean).length;

  const getStrengthLabel = () => {
    if (strengthScore === 0) return { label: "Very Weak", color: "bg-slate-200 text-slate-400" };
    if (strengthScore <= 2) return { label: "Weak", color: "bg-red-500 text-red-600" };
    if (strengthScore === 3) return { label: "Medium", color: "bg-amber-500 text-amber-600" };
    return { label: "Strong", color: "bg-emerald-500 text-emerald-600" };
  };

  const strength = getStrengthLabel();

  const onSubmit = async (data: ResetPasswordInput) => {
    setIsLoading(true);
    setServerError(null);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          password: data.password,
          confirmPassword: data.confirmPassword,
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.error?.message || json.message || "Failed to reset password.");
      }

      setIsSuccess(true);
      setTimeout(() => {
        router.push("/login?reset=success");
      }, 2500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Password reset failed.";
      setServerError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900">Password Reset Successfully!</h3>
          <p className="text-xs text-slate-600 font-medium">
            Your password has been updated. Redirecting you to sign in...
          </p>
        </div>
        <Link href="/login">
          <Button size="md" className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs">
            Sign In Now
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Hidden Token input */}
      <input type="hidden" {...register("token")} value={token} />

      {/* Server Error Banner */}
      {serverError && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2 leading-relaxed">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{serverError}</span>
        </div>
      )}

      {/* New Password Input */}
      <PasswordInput
        label="New Password"
        placeholder="••••••••"
        autoComplete="new-password"
        required
        error={errors.password?.message}
        {...register("password")}
      />

      {/* Password Strength Indicator Meter */}
      {passwordValue.length > 0 && (
        <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl space-y-2 text-xs">
          <div className="flex items-center justify-between font-semibold text-slate-700">
            <span>Password Strength</span>
            <span className={strength.color.split(" ")[1]}>{strength.label}</span>
          </div>

          {/* Strength Bar */}
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden flex gap-1">
            <div className={`h-full flex-1 transition-all ${strengthScore >= 1 ? strength.color.split(" ")[0] : "bg-transparent"}`} />
            <div className={`h-full flex-1 transition-all ${strengthScore >= 2 ? strength.color.split(" ")[0] : "bg-transparent"}`} />
            <div className={`h-full flex-1 transition-all ${strengthScore >= 3 ? strength.color.split(" ")[0] : "bg-transparent"}`} />
            <div className={`h-full flex-1 transition-all ${strengthScore >= 4 ? strength.color.split(" ")[0] : "bg-transparent"}`} />
          </div>

          {/* Checklist */}
          <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11px]">
            <div className={`flex items-center gap-1 font-medium ${hasMinLength ? "text-emerald-600" : "text-slate-400"}`}>
              {hasMinLength ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
              <span>At least 8 characters</span>
            </div>
            <div className={`flex items-center gap-1 font-medium ${hasUppercase ? "text-emerald-600" : "text-slate-400"}`}>
              {hasUppercase ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
              <span>Uppercase letter</span>
            </div>
            <div className={`flex items-center gap-1 font-medium ${hasLowercase ? "text-emerald-600" : "text-slate-400"}`}>
              {hasLowercase ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
              <span>Lowercase letter</span>
            </div>
            <div className={`flex items-center gap-1 font-medium ${hasNumber ? "text-emerald-600" : "text-slate-400"}`}>
              {hasNumber ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
              <span>Number (0-9)</span>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Password Input */}
      <PasswordInput
        label="Confirm New Password"
        placeholder="••••••••"
        autoComplete="new-password"
        required
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isLoading}
        className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md shadow-blue-600/20"
      >
        <ShieldCheck className="w-4 h-4 mr-1.5" />
        Reset Password
      </Button>
    </form>
  );
}
