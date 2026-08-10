"use client";

import React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  className?: string;
}

export function SearchBar({ className }: SearchBarProps) {
  return (
    <div className={cn("relative flex items-center", className)}>
      <div className="relative w-full max-w-xs md:max-w-sm">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          placeholder="Search platform..."
          aria-label="Search"
          className={cn(
            "w-full h-9 pl-9 pr-12 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400",
            "transition-colors duration-150 outline-none",
            "hover:bg-white hover:border-slate-300",
            "focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          )}
        />
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-medium text-slate-400 shadow-xs pointer-events-none">
          <span>⌘</span>
          <span>K</span>
        </div>
      </div>
    </div>
  );
}
