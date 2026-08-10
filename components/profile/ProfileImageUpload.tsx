"use client";

import React, { useRef, useState } from "react";
import { Upload, Trash2, Camera, User } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ProfileImageUploadProps {
  currentImage?: string | null;
  name: string;
  isEditing: boolean;
  onImageChange: (base64Image: string | null) => void;
}

const MAX_FILE_SIZE_MB = 5;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function ProfileImageUpload({
  currentImage,
  name,
  isEditing,
  onImageChange,
}: ProfileImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(currentImage || null);

  const getInitials = (str: string) => {
    const parts = str.trim().split(/\s+/);
    if (parts.length === 1) return parts[0][0]?.toUpperCase() || "U";
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Invalid File Type", {
        description: "Only JPEG, PNG, and WebP images are allowed.",
      });
      return;
    }

    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      toast.error("File Too Large", {
        description: `Image size must not exceed ${MAX_FILE_SIZE_MB}MB.`,
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPreview(result);
      onImageChange(result);
      toast.success("Image Selected", {
        description: "Click Save to apply your new profile picture.",
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setPreview(null);
    onImageChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      {/* Avatar Container */}
      <div className="relative group">
        <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full border-4 border-white shadow-md bg-blue-600 flex items-center justify-center text-white text-2xl font-bold overflow-hidden shrink-0">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview}
              alt={name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span>{getInitials(name)}</span>
          )}
        </div>

        {isEditing && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Upload profile image"
            className="absolute bottom-0 right-0 h-9 w-9 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Upload Controls & Description */}
      {isEditing && (
        <div className="space-y-2 text-center sm:text-left">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleFileSelect}
          />

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors shadow-xs"
            >
              <Upload className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              Upload Photo
            </button>

            {preview && (
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 text-xs font-semibold text-rose-600 hover:bg-rose-100 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Remove
              </button>
            )}
          </div>

          <p className="text-[11px] text-slate-400">
            JPG, PNG or WebP. Max file size {MAX_FILE_SIZE_MB}MB.
          </p>
        </div>
      )}
    </div>
  );
}
