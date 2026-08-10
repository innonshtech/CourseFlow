"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { RegisterInput } from "@/validators/auth";
import { authService } from "@/services/auth";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleRegister = async (data: RegisterInput) => {
    setIsLoading(true);
    setServerError(null);

    try {
      const response = await authService.register(data);

      toast.success("Account created successfully!", {
        description: "Welcome to Innonsh Edu.",
      });

      // Refresh auth context session state
      await refreshUser();

      // Redirect user to specific role dashboard
      const user = response.data?.user;
      const target =
        user?.role === Role.ADMIN
          ? "/admin/dashboard"
          : user?.role === Role.CREATOR
          ? "/creator/dashboard"
          : "/student/dashboard";

      router.replace(target);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Registration failed. Please try again.";

      setServerError(errorMessage);

      toast.error("Registration Failed", {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6">
      {/* Header section */}
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Create an Account
        </h1>
        <p className="text-sm text-slate-500">
          Start your journey as a creator or learner today.
        </p>
      </div>

      {/* Register Form */}
      <RegisterForm
        onSubmit={handleRegister}
        isLoading={isLoading}
        serverError={serverError}
      />

      {/* Login Redirect Link */}
      <p className="text-center text-sm text-slate-500 pt-2 border-t border-slate-100">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-blue-600 hover:text-blue-700 transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
