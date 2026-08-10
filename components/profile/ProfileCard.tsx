"use client";

import React from "react";
import { UserProfileDto } from "@/types/profile";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileInfo } from "@/components/profile/ProfileInfo";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { ChangePasswordForm } from "@/components/profile/ChangePasswordForm";
import { UpdateProfileSchemaInput, ChangePasswordSchemaInput } from "@/validators/profile";

interface ProfileCardProps {
  profile: UserProfileDto;
  isEditing: boolean;
  onToggleEdit: () => void;
  onUpdateProfile: (data: UpdateProfileSchemaInput) => Promise<void>;
  onChangePassword: (data: ChangePasswordSchemaInput) => Promise<void>;
  isUpdatingProfile?: boolean;
}

export function ProfileCard({
  profile,
  isEditing,
  onToggleEdit,
  onUpdateProfile,
  onChangePassword,
  isUpdatingProfile = false,
}: ProfileCardProps) {
  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Profile Header (Banner & Toggle) */}
      <ProfileHeader
        profile={profile}
        isEditing={isEditing}
        onToggleEdit={onToggleEdit}
      />

      {/* Main Body: View Mode vs Edit Mode Form */}
      {isEditing ? (
        <ProfileForm
          profile={profile}
          onSubmit={onUpdateProfile}
          onCancel={onToggleEdit}
          isLoading={isUpdatingProfile}
        />
      ) : (
        <ProfileInfo profile={profile} />
      )}

      {/* Security: Change Password Form Section */}
      <ChangePasswordForm onSubmit={onChangePassword} />
    </div>
  );
}
