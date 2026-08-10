"use client";

import React, { useRef, useState } from "react";
import { FileText, Upload, Trash2, ExternalLink, FileCheck, Loader2, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getPdfDownloadUrl, sanitizeDownloadFilename } from "@/utils/pdf";
import { toast } from "sonner";

interface PdfUploadPreviewProps {
  value?: string | null;
  onChange: (url: string | null) => void;
  lessonTitle?: string;
  error?: string;
}

export function PdfUploadPreview({ value, onChange, lessonTitle, error }: PdfUploadPreviewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      toast.error("Invalid file format", {
        description: "Please upload a valid PDF document (.pdf).",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size limit exceeded", {
        description: "PDF file size must not exceed 10MB.",
      });
      return;
    }

    setIsUploading(true);
    setFileName(file.name);

    try {
      const formData = new FormData();
      formData.append("file", file);
      if (lessonTitle && lessonTitle.trim()) {
        formData.append("title", lessonTitle.trim());
      }

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || data.error || `Upload failed with status ${response.status}`);
      }

      const uploadedUrl = data.data?.secure_url || data.data?.url;
      if (!uploadedUrl) {
        throw new Error("No URL returned from upload server.");
      }

      onChange(uploadedUrl);
      toast.success("PDF uploaded successfully!");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "PDF upload failed";
      toast.error("Upload Error", { description: msg });
      setFileName(null);
      onChange(null);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    setFileName(null);
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-3">
      <input
        type="file"
        ref={fileInputRef}
        accept="application/pdf,.pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div className="p-4 border border-blue-100 bg-blue-50/50 rounded-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 font-bold text-xs">
              PDF
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">
                {fileName || (value.startsWith("blob:") ? "Stale_File_Reupload_Required.pdf" : "Lesson_Notes_Document.pdf")}
              </p>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                <span className="flex items-center gap-1 text-emerald-600 font-medium">
                  <FileCheck className="w-3 h-3" /> Attached
                </span>
                <span>•</span>
                <a
                  href={getPdfDownloadUrl(value, sanitizeDownloadFilename(fileName || lessonTitle))}
                  download={sanitizeDownloadFilename(fileName || lessonTitle)}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline text-blue-600 font-medium flex items-center gap-1"
                >
                  <Download className="w-3 h-3" /> Download PDF
                </a>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Remove PDF"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Paste PDF Document URL (e.g. https://.../notes.pdf)"
              value={value || ""}
              onChange={(e) => onChange(e.target.value || null)}
              className="w-full h-10 px-3.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">or</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="h-10 border-dashed border-blue-300 bg-blue-50/30 text-blue-600 hover:bg-blue-50 hover:border-blue-400"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" /> Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-1.5" /> Select File
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
