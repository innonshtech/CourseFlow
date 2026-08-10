"use client";

import React from "react";
import { useProfile } from "@/hooks/useProfile";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Settings, User, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function StudentSettingsPage() {
  const {
    profile,
    isLoading,
    error,
    isEditing,
    isUpdatingProfile,
    toggleEditMode,
    updateProfile,
    changePassword,
    refetchProfile,
  } = useProfile();

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center gap-3">
        <LoadingSpinner size="lg" className="text-blue-600" />
        <p className="text-sm font-medium text-slate-500 animate-pulse">
          Loading account settings...
        </p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md mx-auto space-y-4 shadow-sm my-12">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto border border-blue-100">
          <User className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-900">Unable to Load Profile</h3>
          <p className="text-xs text-slate-500">
            {error || "Your account profile information could not be loaded at this time."}
          </p>
        </div>
        <div className="pt-2">
          <Button variant="outline" size="sm" onClick={refetchProfile} className="inline-flex items-center gap-1.5 font-bold text-xs">
            <RefreshCw className="w-3.5 h-3.5" /> Try Again
          </Button>
        </div>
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
            Account & Security Settings
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your public profile, account details, and password security.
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
