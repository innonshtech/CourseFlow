"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { UserProfileDto } from "@/types/profile";
import { profileService } from "@/services/profile.service";
import { UpdateProfileSchemaInput, ChangePasswordSchemaInput } from "@/validators/profile";

import { useAuth } from "@/hooks/useAuth";

export function useProfile() {
  const { updateUser, refreshUser } = useAuth();
  const [profile, setProfile] = useState<UserProfileDto | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState<boolean>(false);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await profileService.getProfile();
      const fetchedProfile = ((response.data as any)?.profile || response.data) as UserProfileDto;
      if (fetchedProfile && (fetchedProfile.id || fetchedProfile.email)) {
        setProfile(fetchedProfile);
      } else {
        setProfile(null);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load profile details";
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const toggleEditMode = useCallback(() => {
    setIsEditing((prev) => !prev);
  }, []);

  const handleUpdateProfile = async (data: UpdateProfileSchemaInput) => {
    setIsUpdatingProfile(true);
    try {
      const response = await profileService.updateProfile(data);
      const updatedProfile = ((response.data as any)?.profile || response.data) as UserProfileDto;
      if (updatedProfile) {
        setProfile(updatedProfile);
        // Instantly update global AuthContext user session state in memory for real-time UI refresh
        updateUser({
          name: updatedProfile.name,
          email: updatedProfile.email,
          profileImage: updatedProfile.profileImage,
          bio: updatedProfile.bio,
        });
        // Refetch /api/auth/me asynchronously to ensure 100% session parity
        refreshUser().catch(() => {});
        toast.success("Profile Updated", {
          description: "Your profile information has been saved successfully.",
        });
        setIsEditing(false);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to update profile";
      toast.error("Update Failed", { description: msg });
      throw err;
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleChangePassword = async (data: ChangePasswordSchemaInput) => {
    await profileService.changePassword(data);
  };

  return {
    profile,
    isLoading,
    error,
    isEditing,
    isUpdatingProfile,
    toggleEditMode,
    updateProfile: handleUpdateProfile,
    changePassword: handleChangePassword,
    refetchProfile: fetchProfile,
  };
}
