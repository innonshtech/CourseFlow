"use client";

import React from "react";
import { UserProfileDto } from "@/types/profile";
import { Role } from "@/types/auth";
import { Globe, Video, Share2, Camera, Phone, UserCheck, ShieldCheck } from "lucide-react";

interface ProfileInfoProps {
  profile: UserProfileDto;
}

export function ProfileInfo({ profile }: ProfileInfoProps) {
  const isCreator = profile.role === Role.CREATOR || profile.role === Role.ADMIN;

  return (
    <div className="space-y-6">
      {/* Basic Personal Information Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs space-y-6">
        <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
          Personal Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Full Name
            </span>
            <p className="text-sm font-medium text-slate-900">{profile.name}</p>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Email Address
            </span>
            <p className="text-sm font-medium text-slate-900">{profile.email}</p>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Phone Number
            </span>
            <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {profile.phone || <span className="text-slate-400 italic">Not provided</span>}
            </p>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              User Role
            </span>
            <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
              <UserCheck className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
              <span className="capitalize">{profile.role.toLowerCase()}</span>
            </p>
          </div>
        </div>

        {/* Bio */}
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
            Bio
          </span>
          <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 min-h-[60px]">
            {profile.bio || <span className="text-slate-400 italic">No bio provided yet.</span>}
          </p>
        </div>
      </div>

      {/* Creator Information Section */}
      {isCreator && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs space-y-6">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
            Creator Profile & Branding
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Public Display Name
              </span>
              <p className="text-sm font-medium text-slate-900">
                {profile.displayName || profile.name}
              </p>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Terms & Conditions Agreement
              </span>
              <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Accepted (Read-only)</span>
              </p>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Creator Channel Description
            </span>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 min-h-[60px]">
              {profile.creatorDescription || (
                <span className="text-slate-400 italic">No creator description added.</span>
              )}
            </p>
          </div>

          {/* Social Links */}
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
              Social Channels & Links
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.website ? (
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:text-blue-600 hover:border-blue-200 transition-colors"
                >
                  <Globe className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  <span className="truncate">{profile.website}</span>
                </a>
              ) : (
                <div className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50/50 text-xs text-slate-400">
                  <Globe className="w-4 h-4 text-slate-300" aria-hidden="true" />
                  <span>Website: Not linked</span>
                </div>
              )}

              {profile.youtube ? (
                <a
                  href={profile.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:text-rose-600 hover:border-rose-200 transition-colors"
                >
                  <Video className="w-4 h-4 text-rose-500" aria-hidden="true" />
                  <span className="truncate">{profile.youtube}</span>
                </a>
              ) : (
                <div className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50/50 text-xs text-slate-400">
                  <Video className="w-4 h-4 text-slate-300" aria-hidden="true" />
                  <span>YouTube: Not linked</span>
                </div>
              )}

              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:text-blue-700 hover:border-blue-200 transition-colors"
                >
                  <Share2 className="w-4 h-4 text-blue-600" aria-hidden="true" />
                  <span className="truncate">{profile.linkedin}</span>
                </a>
              ) : (
                <div className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50/50 text-xs text-slate-400">
                  <Share2 className="w-4 h-4 text-slate-300" aria-hidden="true" />
                  <span>LinkedIn: Not linked</span>
                </div>
              )}

              {profile.instagram ? (
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:text-purple-600 hover:border-purple-200 transition-colors"
                >
                  <Camera className="w-4 h-4 text-purple-500" aria-hidden="true" />
                  <span className="truncate">{profile.instagram}</span>
                </a>
              ) : (
                <div className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50/50 text-xs text-slate-400">
                  <Camera className="w-4 h-4 text-slate-300" aria-hidden="true" />
                  <span>Instagram: Not linked</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
