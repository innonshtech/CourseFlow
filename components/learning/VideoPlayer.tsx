"use client";

import React, { useState } from "react";
import { Play, AlertCircle, Video } from "lucide-react";

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  onEnded?: () => void;
}

export function VideoPlayer({ videoUrl, title, onEnded }: VideoPlayerProps) {
  const [hasError, setHasError] = useState(false);

  if (!videoUrl || hasError) {
    return (
      <div className="aspect-video w-full bg-slate-900 rounded-2xl flex flex-col items-center justify-center text-white p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold">Video Unavailable</p>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            The video source for &quot;{title}&quot; could not be loaded or is invalid.
          </p>
        </div>
      </div>
    );
  }

  // Check YouTube URL embed format
  const isYouTube = videoUrl.includes("youtube.com") || videoUrl.includes("youtu.be");
  let embedUrl = videoUrl;

  if (isYouTube) {
    let videoId = "";
    if (videoUrl.includes("v=")) {
      videoId = videoUrl.split("v=")[1]?.split("&")[0] || "";
    } else if (videoUrl.includes("youtu.be/")) {
      videoId = videoUrl.split("youtu.be/")[1]?.split("?")[0] || "";
    }
    if (videoId) {
      embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    }
  }

  // Check Vimeo URL embed format
  const isVimeo = videoUrl.includes("vimeo.com");
  if (isVimeo) {
    const vimeoId = videoUrl.split("vimeo.com/")[1]?.split("?")[0] || "";
    if (vimeoId) {
      embedUrl = `https://player.vimeo.com/video/${vimeoId}`;
    }
  }

  if (isYouTube || isVimeo) {
    return (
      <div className="relative aspect-video w-full bg-slate-900 rounded-2xl overflow-hidden shadow-md">
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  // Standard HTML5 Video Player (MP4 / WebM / HLS)
  return (
    <div className="relative aspect-video w-full bg-slate-950 rounded-2xl overflow-hidden shadow-md group">
      <video
        src={videoUrl}
        controls
        controlsList="nodownload"
        className="w-full h-full object-contain"
        onEnded={onEnded}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
