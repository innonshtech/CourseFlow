"use client";

import React from "react";
import { useProfile } from "@/hooks/useProfile";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Settings, ShieldCheck, Sliders } from "lucide-react";

export default function AdminSettingsPage() {
  const {
    profile,
    isLoading,
    isEditing,
    isUpdatingProfile,
    toggleEditMode,
    updateProfile,
    changePassword,
  } = useProfile();

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center gap-3">
        <LoadingSpinner size="lg" className="text-blue-600" />
        <p className="text-sm font-medium text-slate-500 animate-pulse">
          Loading platform settings...
        </p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md mx-auto space-y-3">
        <p className="text-sm text-slate-600">Unable to load admin profile data.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-3.5">
        <div className="h-11 w-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Platform Settings & Admin Profile
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage administrator credentials, profile details, and security parameters.
          </p>
        </div>
      </div>

      <ProfileCard
        profile={profile}
        isEditing={isEditing}
        onToggleEdit={toggleEditMode}
        onUpdateProfile={updateProfile}
        onChangePassword={changePassword}
        isUpdatingProfile={isUpdatingProfile}
      />
    </div>
  );
}
