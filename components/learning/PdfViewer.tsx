"use client";

import React, { useState } from "react";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { getPdfDownloadUrl, sanitizeDownloadFilename } from "@/utils/pdf";
import { toast } from "sonner";

interface PdfViewerProps {
  pdfUrl: string | null;
  lessonTitle: string;
  className?: string;
}

export function PdfViewer({ pdfUrl, lessonTitle, className }: PdfViewerProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  if (!pdfUrl || !pdfUrl.trim()) {
    return (
      <div
        className={cn(
          "bg-slate-50/80 border border-slate-200/60 rounded-2xl p-4 flex items-center justify-between text-slate-500 text-xs",
          className
        )}
      >
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-slate-400">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-700">Lesson Notes</h4>
            <p className="text-[11px] text-slate-500">No notes available for this lesson.</p>
          </div>
        </div>
      </div>
    );
  }

  const cleanUrl = pdfUrl.trim();
  const sanitizedFilename = sanitizeDownloadFilename(lessonTitle);

  const handleDownload = () => {
    if (!cleanUrl) {
      toast.error("Notes unavailable");
      return;
    }

    setIsDownloading(true);

    try {
      const downloadUrl = getPdfDownloadUrl(cleanUrl, sanitizedFilename);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = sanitizedFilename;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.open(cleanUrl, "_blank");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className={cn(
        "bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
        className
      )}
    >
      <div className="flex items-center gap-3.5">
        <div className="h-10 w-10 rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs sm:text-sm font-bold text-slate-900">
            Lesson Notes (PDF)
          </h4>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Supplementary study notes for &quot;{lessonTitle}&quot;
          </p>
        </div>
      </div>

      {/* Action Button: Download PDF only */}
      <div className="flex items-center gap-2.5 w-full sm:w-auto">
        <Button
          type="button"
          onClick={handleDownload}
          isLoading={isDownloading}
          className="flex-1 sm:flex-none h-9 px-4 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-2xs cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 mr-1" />
          <span>Download PDF</span>
        </Button>
      </div>
    </div>
  );
}
