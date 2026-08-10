"use client";

import React from "react";
import { Loader2, Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-center font-sans space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 animate-pulse">
        <Sparkles className="w-6 h-6" />
      </div>
      <div className="flex items-center gap-2 text-slate-600 text-sm font-semibold">
        <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
        <span>Loading Innonsh Edu...</span>
      </div>
    </div>
  );
}
