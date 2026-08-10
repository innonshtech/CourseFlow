"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { changePasswordSchema, ChangePasswordSchemaInput } from "@/validators/profile";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { Lock, ShieldCheck } from "lucide-react";

interface ChangePasswordFormProps {
  onSubmit: (data: ChangePasswordSchemaInput) => Promise<void>;
}

export function ChangePasswordForm({ onSubmit }: ChangePasswordFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordSchemaInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const handleFormSubmit = async (data: ChangePasswordSchemaInput) => {
    setIsLoading(true);
    try {
      await onSubmit(data);
      reset();
      toast.success("Password Changed", {
        description: "Your account password has been updated successfully.",
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to change password.";
      toast.error("Password Update Failed", { description: msg });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="h-9 w-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
          <Lock className="w-4.5 h-4.5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 leading-tight">
            Security & Password
          </h2>
          <p className="text-xs text-slate-500">
            Update your account password to ensure account security.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5" noValidate>
        <PasswordInput
          label="Current Password"
          placeholder="••••••••"
          autoComplete="current-password"
          required
          error={errors.currentPassword?.message}
          {...register("currentPassword")}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <PasswordInput
            label="New Password"
            placeholder="At least 8 chars, 1 uppercase, 1 number"
            autoComplete="new-password"
            required
            error={errors.newPassword?.message}
            {...register("newPassword")}
          />

          <PasswordInput
            label="Confirm New Password"
            placeholder="Re-enter new password"
            autoComplete="new-password"
            required
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
            <span>Encrypted & stored securely.</span>
          </p>

          <Button
            type="submit"
            variant="primary"
            isLoading={isLoading}
            className="px-5"
          >
            Update Password
          </Button>
        </div>
      </form>
    </div>
  );
}
