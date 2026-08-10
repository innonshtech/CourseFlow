"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Upload, Trash2, Image as ImageIcon, Loader2, RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface CourseThumbnailUploaderProps {
  value: string | null | undefined;
  onChange: (url: string) => void;
  error?: string;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB limit
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
const ALLOWED_MIMES = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

export function CourseThumbnailUploader({
  value,
  onChange,
  error,
}: CourseThumbnailUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleSelectClick = () => {
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);

    // 1. Format Validation
    const fileNameLower = file.name.toLowerCase();
    const isExtensionValid = ALLOWED_EXTENSIONS.some((ext) => fileNameLower.endsWith(ext));
    const isMimeValid = ALLOWED_MIMES.includes(file.type.toLowerCase());

    if (!isExtensionValid && !isMimeValid) {
      const err = "Invalid image format. Only JPG, JPEG, PNG, and WEBP files are allowed.";
      setUploadError(err);
      toast.error(err);
      return;
    }

    // 2. Size Validation
    if (file.size > MAX_FILE_SIZE_BYTES) {
      const err = "File size exceeds 5MB limit. Please select a smaller image.";
      setUploadError(err);
      toast.error(err);
      return;
    }

    // 3. Upload to Cloudinary via /api/upload
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error?.message || json.message || "Failed to upload image.");
      }

      const uploadedUrl = json.data?.secure_url || json.data?.url;
      if (!uploadedUrl) {
        throw new Error("No secure URL returned from Cloudinary.");
      }

      onChange(uploadedUrl);
      toast.success("Thumbnail uploaded successfully!");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Image upload failed. Please try again.";
      setUploadError(msg);
      toast.error(msg);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemove = async () => {
    setUploadError(null);
    if (value && value.includes("cloudinary.com")) {
      try {
        await fetch("/api/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: value }),
        });
      } catch {
        // Silent cleanup fallback
      }
    }
    onChange("");
    toast.info("Thumbnail removed.");
  };

  const displayError = uploadError || error;

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-700">
        Course Thumbnail <span className="text-slate-400 font-normal">(JPG, JPEG, PNG, WEBP up to 5MB)</span>
      </label>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/jpg"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* ── Case 1: Thumbnail Uploaded (Image Preview Card) ────────────── */}
      {value ? (
        <div className="relative aspect-video w-full max-w-md bg-slate-900 rounded-2xl border border-slate-200 overflow-hidden shadow-xs group">
          <Image
            src={value}
            alt="Course Thumbnail Preview"
            fill
            className="object-cover transition-transform group-hover:scale-105"
            unoptimized
          />

          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
            <button
              type="button"
              onClick={handleSelectClick}
              disabled={isUploading}
              className="px-3.5 py-2 bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <RefreshCw className={cn("w-3.5 h-3.5", isUploading && "animate-spin")} />
              <span>Replace</span>
            </button>

            <button
              type="button"
              onClick={handleRemove}
              disabled={isUploading}
              className="px-3.5 py-2 bg-red-600/90 text-white hover:bg-red-600 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>

          {/* Uploading Overlay */}
          {isUploading && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-2">
              <Loader2 className="w-6 h-6 animate-spin text-blue-400" />
              <p className="text-xs font-semibold">Uploading to Cloudinary...</p>
            </div>
          )}
        </div>
      ) : (
        /* ── Case 2: No Thumbnail Uploaded (Upload Dropzone) ────────── */
        <div
          onClick={handleSelectClick}
          className={cn(
            "border-2 border-dashed rounded-2xl p-6 text-center space-y-3 transition-all cursor-pointer bg-slate-50/50 hover:bg-blue-50/40 hover:border-blue-300",
            displayError ? "border-red-300 bg-red-50/30" : "border-slate-200"
          )}
        >
          {isUploading ? (
            <div className="py-4 space-y-2">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
              <p className="text-xs font-bold text-slate-800">Uploading thumbnail...</p>
              <p className="text-[11px] text-slate-400">Saving image to Cloudinary storage</p>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-2xs">
                <ImageIcon className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-800">
                  Select a thumbnail image from your computer
                </p>
                <p className="text-[11px] text-slate-400">
                  Supported formats: <strong className="text-slate-600">JPG, JPEG, PNG, WEBP</strong> (Max 5MB)
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectClick();
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-colors inline-flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Thumbnail</span>
              </button>
            </>
          )}
        </div>
      )}

      {/* Error Message Display */}
      {displayError && (
        <p className="text-xs text-red-500 font-semibold flex items-center gap-1 pt-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{displayError}</span>
        </p>
      )}
    </div>
  );
}
