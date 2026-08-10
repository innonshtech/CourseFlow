import React from "react";
import { Sparkles } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: React.ElementType;
}

export function PlaceholderPage({
  title,
  description,
  icon: Icon = Sparkles,
}: PlaceholderPageProps) {
  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {title}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">{description}</p>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-12 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <div className="h-16 w-16 mx-auto rounded-3xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
            <Icon className="w-8 h-8 text-blue-600" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-base font-bold text-slate-900">
              {title}
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
