"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { GraduationCap, Sparkles, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";
import { LoginInput } from "@/validators/auth";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { cn } from "@/lib/utils";

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");

  const { login, logout } = useAuth();
  const [selectedRole, setSelectedRole] = useState<Role>(Role.STUDENT);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleLogin = async (data: LoginInput) => {
    setIsLoading(true);
    setServerError(null);

    try {
      const user = await login(data);

      // Verify authenticated user's actual role matches selected login role
      if (user.role !== selectedRole) {
        // Clear authenticated session cleanly
        await logout();

        let roleMismatchMsg = "This account is not registered as a Student.";
        if (selectedRole === Role.CREATOR) {
          roleMismatchMsg = "This account is not registered as a Creator.";
        } else if (selectedRole === Role.ADMIN) {
          roleMismatchMsg = "This account is not registered as an Admin.";
        }

        setServerError(roleMismatchMsg);
        toast.error("Role Mismatch", {
          description: roleMismatchMsg,
        });
        return;
      }

      toast.success("Welcome back!", {
        description: `Logged in as ${user.name} (${user.role})`,
      });

      // Role-based immediate redirect without generic /dashboard fallback
      let targetPath = "/student/dashboard";

      if (user.role === Role.ADMIN) {
        targetPath = callbackUrl && callbackUrl.startsWith("/admin") ? callbackUrl : "/admin/dashboard";
      } else if (user.role === Role.CREATOR) {
        targetPath = callbackUrl && callbackUrl.startsWith("/creator") ? callbackUrl : "/creator/dashboard";
      } else {
        targetPath = callbackUrl && callbackUrl.startsWith("/") && !callbackUrl.startsWith("/creator") && !callbackUrl.startsWith("/admin") 
          ? callbackUrl 
          : "/student/dashboard";
      }

      router.replace(targetPath);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Invalid credentials or login failed.";

      setServerError(errorMessage);

      toast.error("Authentication Failed", {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6">
      {/* Header */}
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Sign In
        </h1>
        <p className="text-sm text-slate-500">
          Welcome back! Please select your account type and enter your details.
        </p>
      </div>

      {/* Role Selector Tabs */}
      <div className="flex rounded-2xl bg-slate-100 p-1.5 gap-1 border border-slate-200/80 select-none">
        {[
          { role: Role.STUDENT, label: "Student", icon: GraduationCap },
          { role: Role.CREATOR, label: "Creator", icon: Sparkles },
          { role: Role.ADMIN, label: "Admin", icon: ShieldCheck },
        ].map((tab) => {
          const isSelected = selectedRole === tab.role;
          const Icon = tab.icon;

          return (
            <button
              key={tab.role}
              type="button"
              onClick={() => {
                setSelectedRole(tab.role);
                setServerError(null);
              }}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-150 outline-none",
                isSelected
                  ? tab.role === Role.ADMIN
                    ? "bg-slate-900 text-white shadow-sm"
                    : tab.role === Role.CREATOR
                    ? "bg-purple-600 text-white shadow-sm shadow-purple-600/20"
                    : "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
              )}
            >
              <Icon className={cn("w-4 h-4", isSelected ? "text-white" : "text-slate-400")} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Authentication Form */}
      <LoginForm
        onSubmit={handleLogin}
        isLoading={isLoading}
        serverError={serverError}
      />

      {/* Switch to Register */}
      <p className="text-center text-sm text-slate-500 pt-2 border-t border-slate-100">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-bold text-blue-600 hover:text-blue-700 transition-colors"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size="lg" className="text-blue-600" />
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  );
}
