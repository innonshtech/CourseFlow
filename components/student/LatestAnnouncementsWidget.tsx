"use client";

import React from "react";
import { Megaphone, Bell, Calendar, Sparkles } from "lucide-react";

interface Announcement {
  id: string;
  title: string;
  content: string;
  category: string;
  createdAt: string;
  isImportant?: boolean;
}

interface LatestAnnouncementsWidgetProps {
  announcements: Announcement[];
}

export function LatestAnnouncementsWidget({ announcements }: LatestAnnouncementsWidgetProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
              <Megaphone className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Latest Announcements</h3>
          </div>
          <p className="text-xs text-slate-500">Platform updates and instructor notices</p>
        </div>

        <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-bold text-[11px] rounded-full border border-indigo-100 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-indigo-600" /> Updates
        </span>
      </div>

      {announcements.length === 0 ? (
        <div className="py-8 text-center space-y-1 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <p className="text-xs font-semibold text-slate-600">No announcements right now</p>
          <p className="text-[11px] text-slate-400">Important notices will be displayed here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {announcements.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-xl border transition-colors space-y-1.5 ${
                item.isImportant
                  ? "bg-indigo-50/50 border-indigo-200/80"
                  : "bg-slate-50/60 border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-white text-indigo-700 rounded-md border border-indigo-100 shadow-2xs uppercase">
                  {item.category}
                </span>
                <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
                  <Calendar className="w-3 h-3" />
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h4 className="text-xs font-bold text-slate-900 leading-snug">{item.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{item.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
