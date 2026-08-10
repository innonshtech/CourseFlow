"use client";

import React from "react";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalyticsStatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  colorScheme?: "blue" | "emerald" | "purple" | "amber" | "indigo" | "rose";
  className?: string;
}

const colorStyles = {
  blue: {
    bg: "bg-blue-50/70",
    border: "border-blue-100",
    iconBg: "bg-blue-500 text-white",
    text: "text-blue-600",
  },
  emerald: {
    bg: "bg-emerald-50/70",
    border: "border-emerald-100",
    iconBg: "bg-emerald-500 text-white",
    text: "text-emerald-600",
  },
  purple: {
    bg: "bg-purple-50/70",
    border: "border-purple-100",
    iconBg: "bg-purple-500 text-white",
    text: "text-purple-600",
  },
  amber: {
    bg: "bg-amber-50/70",
    border: "border-amber-100",
    iconBg: "bg-amber-500 text-white",
    text: "text-amber-600",
  },
  indigo: {
    bg: "bg-indigo-50/70",
    border: "border-indigo-100",
    iconBg: "bg-indigo-500 text-white",
    text: "text-indigo-600",
  },
  rose: {
    bg: "bg-rose-50/70",
    border: "border-rose-100",
    iconBg: "bg-rose-500 text-white",
    text: "text-rose-600",
  },
};

export function AnalyticsStatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  colorScheme = "blue",
  className,
}: AnalyticsStatCardProps) {
  const styles = colorStyles[colorScheme];

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between gap-4",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {value}
          </h3>
        </div>
        <div
          className={cn(
            "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs",
            styles.iconBg
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {(subtitle || trend) && (
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100 text-xs font-medium">
          {trend && (
            <span
              className={cn(
                "px-2 py-0.5 rounded-md font-bold text-[11px]",
                trend.isPositive !== false
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-rose-50 text-rose-700 border border-rose-200"
              )}
            >
              {trend.value}
            </span>
          )}
          {subtitle && <span className="text-slate-500 truncate">{subtitle}</span>}
        </div>
      )}
    </div>
  );
}
