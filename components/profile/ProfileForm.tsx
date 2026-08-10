"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserProfileDto } from "@/types/profile";
import { updateProfileSchema, UpdateProfileSchemaInput } from "@/validators/profile";
import { Role } from "@/types/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { FormLabel } from "@/components/ui/FormLabel";
import { ProfileImageUpload } from "@/components/profile/ProfileImageUpload";
import { Globe, Video, Share2, Camera, Save, X, ShieldCheck } from "lucide-react";

interface ProfileFormProps {
  profile: UserProfileDto;
  onSubmit: (data: UpdateProfileSchemaInput) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ProfileForm({
  profile,
  onSubmit,
  onCancel,
  isLoading = false,
}: ProfileFormProps) {
  const isCreator = profile.role === Role.CREATOR || profile.role === Role.ADMIN;
  const [profileImage, setProfileImage] = useState<string | null>(
    profile.profileImage || null
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UpdateProfileSchemaInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: profile.name || "",
      phone: profile.phone || "",
      bio: profile.bio || "",
      profileImage: profile.profileImage || "",
      creatorDescription: profile.creatorDescription || "",
      displayName: profile.displayName || "",
      website: profile.website || "",
      youtube: profile.youtube || "",
      linkedin: profile.linkedin || "",
      instagram: profile.instagram || "",
    },
  });

  const handleImageChange = (base64Image: string | null) => {
    setProfileImage(base64Image);
    setValue("profileImage", base64Image || "");
  };

  const handleFormSubmit = async (data: UpdateProfileSchemaInput) => {
    await onSubmit({
      ...data,
      profileImage,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6" noValidate>
      {/* Profile Picture Upload Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs space-y-4">
        <FormLabel>Profile Picture</FormLabel>
        <ProfileImageUpload
          currentImage={profileImage}
          name={profile.name}
          isEditing={true}
          onImageChange={handleImageChange}
        />
      </div>

      {/* Personal Information Form Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs space-y-6">
        <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
          Personal Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input
            label="Full Name"
            type="text"
            required
            error={errors.name?.message}
            {...register("name")}
          />

          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 000-0000"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>

        {/* Read-Only Email Field */}
        <div>
          <Input
            label="Email Address (Account Identifier)"
            type="email"
            value={profile.email}
            disabled
            className="bg-slate-50 opacity-70 cursor-not-allowed"
          />
          <p className="text-[11px] text-slate-400 mt-1">
            Email address cannot be changed directly.
          </p>
        </div>

        {/* Bio */}
        <div className="space-y-1.5">
          <FormLabel>Bio</FormLabel>
          <textarea
            rows={3}
            placeholder="Tell us a little bit about yourself..."
            className="w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
            {...register("bio")}
          />
          {errors.bio?.message && (
            <p className="text-xs font-medium text-rose-500">{errors.bio.message}</p>
          )}
        </div>
      </div>

      {/* Creator Profile Section */}
      {isCreator && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs space-y-6">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
            Creator Profile & Social Connections
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input
              label="Public Display Name"
              placeholder="e.g. CodeCraft Academy"
              error={errors.displayName?.message}
              {...register("displayName")}
            />

            {/* Read-Only Terms Acceptance */}
            <div className="space-y-1.5">
              <FormLabel>Terms & Conditions Status</FormLabel>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Terms Accepted (Read-Only after registration)</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <FormLabel>Creator Description</FormLabel>
            <textarea
              rows={4}
              placeholder="Describe your channel, course topics, or teaching philosophy..."
              className="w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
              {...register("creatorDescription")}
            />
            {errors.creatorDescription?.message && (
              <p className="text-xs font-medium text-rose-500">
                {errors.creatorDescription.message}
              </p>
            )}
          </div>

          {/* Optional Social Links */}
          <div className="space-y-4 pt-2">
            <FormLabel>Social Links (Optional)</FormLabel>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Website URL"
                placeholder="https://yourwebsite.com"
                leftIcon={<Globe className="w-4 h-4" />}
                error={errors.website?.message}
                {...register("website")}
              />

              <Input
                label="YouTube Channel"
                placeholder="https://youtube.com/@yourchannel"
                leftIcon={<Video className="w-4 h-4" />}
                error={errors.youtube?.message}
                {...register("youtube")}
              />

              <Input
                label="LinkedIn Profile"
                placeholder="https://linkedin.com/in/username"
                leftIcon={<Share2 className="w-4 h-4" />}
                error={errors.linkedin?.message}
                {...register("linkedin")}
              />

              <Input
                label="Instagram Handle"
                placeholder="https://instagram.com/username"
                leftIcon={<Camera className="w-4 h-4" />}
                error={errors.instagram?.message}
                {...register("instagram")}
              />
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons: Save & Cancel */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
          className="px-5"
        >
          <X className="w-4 h-4 mr-1.5" aria-hidden="true" />
          Cancel
        </Button>

        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
          className="px-6"
        >
          <Save className="w-4 h-4 mr-1.5" aria-hidden="true" />
          Save Changes
        </Button>
      </div>
    </form>
  );
}
