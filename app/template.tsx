"use client";

import React from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-in fade-in duration-200 w-full min-h-full">
      {children}
    </div>
  );
}
