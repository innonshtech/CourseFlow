"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User as UserIcon, Mail, AlertCircle, BookOpen, Video } from "lucide-react";
import { registerSchema, RegisterInput } from "@/validators/auth";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { FormLabel } from "@/components/ui/FormLabel";
import { Role } from "@/types/auth";

export interface RegisterFormProps {
  onSubmit: (data: RegisterInput) => Promise<void>;
  isLoading?: boolean;
  serverError?: string | null;
}

export function RegisterForm({
  onSubmit,
  isLoading = false,
  serverError = null,
}: RegisterFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: Role.STUDENT,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Top Server Error Banner */}
      {serverError && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2 leading-relaxed">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Name Field */}
      <Input
        label="Full Name"
        type="text"
        placeholder="John Doe"
        autoComplete="name"
        autoFocus
        required
        leftIcon={<UserIcon className="w-4 h-4 text-slate-400" />}
        error={errors.name?.message}
        {...register("name")}
      />

      {/* Email Field */}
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

      {/* Password Field */}
      <PasswordInput
        label="Password"
        placeholder="At least 8 chars, 1 uppercase, 1 number"
        autoComplete="new-password"
        required
        error={errors.password?.message}
        {...register("password")}
      />

      {/* Role Selection */}
      <div className="space-y-2">
        <FormLabel required>I want to join as a</FormLabel>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex items-center justify-center gap-2 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50/70 has-[:checked]:text-blue-700 transition-all select-none shadow-2xs">
            <input
              type="radio"
              value={Role.STUDENT}
              className="sr-only"
              {...register("role")}
            />
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Student / Learner</span>
          </label>

          <label className="flex items-center justify-center gap-2 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50/70 has-[:checked]:text-blue-700 transition-all select-none shadow-2xs">
            <input
              type="radio"
              value={Role.CREATOR}
              className="sr-only"
              {...register("role")}
            />
            <Video className="w-4 h-4 text-blue-600" />
            <span>Course Creator</span>
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isLoading}
        className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md shadow-blue-600/20"
      >
        Create Account
      </Button>

      {/* Terms & Privacy */}
      <p className="text-center text-xs text-slate-500">
        By registering, you agree to our{" "}
        <Link href="/terms" className="underline font-semibold text-slate-700 hover:text-blue-600">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline font-semibold text-slate-700 hover:text-blue-600">
          Privacy Policy
        </Link>.
      </p>
    </form>
  );
}
