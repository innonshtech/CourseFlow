"use client";

import React from "react";
import { useProfile } from "@/hooks/useProfile";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function AdminProfilePage() {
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
          Loading admin profile…
        </p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md mx-auto space-y-3">
        <p className="text-sm text-slate-600">Unable to load profile data.</p>
      </div>
    );
  }

  return (
    <ProfileCard
      profile={profile}
      isEditing={isEditing}
      onToggleEdit={toggleEditMode}
      onUpdateProfile={updateProfile}
      onChangePassword={changePassword}
      isUpdatingProfile={isUpdatingProfile}
    />
  );
}
