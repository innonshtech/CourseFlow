"use client";

import React from "react";
import { Calendar, Mail, Edit3, X } from "lucide-react";
import { UserProfileDto } from "@/types/profile";
import { Role } from "@/types/auth";
import { cn } from "@/lib/utils";

interface ProfileHeaderProps {
  profile: UserProfileDto;
  isEditing: boolean;
  onToggleEdit: () => void;
}

export function ProfileHeader({
  profile,
  isEditing,
  onToggleEdit,
}: ProfileHeaderProps) {
  const formattedDate = new Date(profile.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const roleBadgeStyles: Record<Role, string> = {
    [Role.ADMIN]: "bg-emerald-50 text-emerald-700 border-emerald-200",
    [Role.CREATOR]: "bg-purple-50 text-purple-700 border-purple-200",
    [Role.STUDENT]: "bg-blue-50 text-blue-700 border-blue-200",
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
      {/* User Basic Info */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            {profile.name}
          </h1>
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wide border",
              roleBadgeStyles[profile.role]
            )}
          >
            {profile.role}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-slate-500">
          <div className="flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-slate-400" aria-hidden="true" />
            <span>{profile.email}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-slate-400" aria-hidden="true" />
            <span>Joined {formattedDate}</span>
          </div>
        </div>
      </div>

      {/* Edit Mode Toggle Button */}
      <div className="shrink-0">
        <button
          type="button"
          onClick={onToggleEdit}
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 shadow-xs outline-none",
            "focus-visible:ring-2 focus-visible:ring-blue-500",
            isEditing
              ? "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
              : "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/20"
          )}
        >
          {isEditing ? (
            <>
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Cancel Editing</span>
            </>
          ) : (
            <>
              <Edit3 className="w-4 h-4" aria-hidden="true" />
              <span>Edit Profile</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
