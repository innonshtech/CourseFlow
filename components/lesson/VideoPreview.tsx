"use client";

import React, { useState } from "react";
import { Play, Video, ExternalLink, AlertCircle } from "lucide-react";

interface VideoPreviewProps {
  videoUrl: string;
  title?: string;
}

export function VideoPreview({ videoUrl, title }: VideoPreviewProps) {
  const [hasError, setHasError] = useState(false);

  if (!videoUrl || !videoUrl.trim()) {
    return (
      <div className="w-full aspect-video bg-slate-900/5 border border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-6 text-center text-slate-400">
        <Video className="w-10 h-10 mb-2 opacity-50 text-slate-500" />
        <p className="text-xs font-medium">No video URL provided</p>
        <p className="text-[11px] text-slate-400 mt-1">
          Paste a direct video file link (.mp4, .webm) or YouTube / Vimeo URL above
        </p>
      </div>
    );
  }

  const cleanUrl = videoUrl.trim();

  // Helper: YouTube URL converter
  const getYouTubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  // Helper: Vimeo URL converter
  const getVimeoEmbedUrl = (url: string) => {
    const regExp = /(?:vimeo\.com\/)(\d+)/;
    const match = url.match(regExp);
    return match ? `https://player.vimeo.com/video/${match[1]}` : null;
  };

  const youtubeEmbed = getYouTubeEmbedUrl(cleanUrl);
  const vimeoEmbed = getVimeoEmbedUrl(cleanUrl);

  if (youtubeEmbed || vimeoEmbed) {
    const embedSrc = youtubeEmbed || vimeoEmbed;
    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-black">
        <div className="relative aspect-video w-full">
          <iframe
            src={embedSrc!}
            title={title || "Video preview"}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-black">
      <div className="relative aspect-video w-full flex items-center justify-center">
        {hasError ? (
          <div className="p-6 text-center text-slate-600 flex flex-col items-center bg-slate-50 w-full h-full justify-center">
            <AlertCircle className="w-8 h-8 text-amber-500 mb-2" />
            <p className="text-xs font-semibold text-slate-800">Unable to load direct video preview</p>
            <p className="text-[11px] text-slate-500 mt-1 max-w-xs break-all">
              {cleanUrl}
            </p>
            <a
              href={cleanUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
            >
              Open Link <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          <video
            src={cleanUrl}
            controls
            preload="metadata"
            onError={() => setHasError(true)}
            className="w-full h-full object-contain"
          >
            Your browser does not support HTML5 video preview.
          </video>
        )}
      </div>
    </div>
  );
}
