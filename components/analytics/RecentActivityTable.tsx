"use client";

import React, { useMemo } from "react";
import { UserCheck, DollarSign, Calendar, Activity } from "lucide-react";
import { formatCurrency } from "@/utils/currency";

interface RecentPayment {
  id: string;
  paymentId: string | null;
  amount: number;
  status: string;
  courseTitle: string;
  createdAt: Date | string;
}

interface RecentEnrollment {
  id: string;
  courseTitle: string;
  enrolledAt: Date | string;
}

interface RecentActivityTableProps {
  payments: RecentPayment[];
  enrollments: RecentEnrollment[];
}

interface ActivityEvent {
  id: string;
  type: "purchase" | "enrollment";
  title: string;
  subtitle: string;
  date: Date;
  amount?: number;
}

/** Formats date into readable string e.g. "Aug 4, 2026" */
function formatDate(dateInput: Date | string): string {
  try {
    const d = new Date(dateInput);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "Recent";
  }
}

export function RecentActivityTable({ payments, enrollments }: RecentActivityTableProps) {
  const activities: ActivityEvent[] = useMemo(() => {
    const events: ActivityEvent[] = [];

    payments.forEach((p) => {
      events.push({
        id: `pay_${p.id}`,
        type: "purchase",
        title: "New Course Purchase",
        subtitle: `${p.courseTitle}`,
        amount: p.amount,
        date: new Date(p.createdAt),
      });
    });

    enrollments.forEach((e) => {
      events.push({
        id: `enr_${e.id}`,
        type: "enrollment",
        title: "New Student Enrollment",
        subtitle: `${e.courseTitle}`,
        date: new Date(e.enrolledAt),
      });
    });

    // Sort by date descending and take top 5
    return events
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 5);
  }, [payments, enrollments]);

  return (
    <div className="bg-white rounded-xl border border-slate-900/10 shadow-2xs overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold">
            <Activity className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
            <p className="text-[11px] text-slate-500">Summary of recent purchases & enrollments</p>
          </div>
        </div>

        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Latest 5 Events
        </span>
      </div>

      {/* Activity List */}
      <div className="p-4">
        {activities.length === 0 ? (
          <div className="py-8 text-center space-y-1 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
            <Activity className="w-6 h-6 text-slate-300 mx-auto" />
            <p className="text-xs font-semibold text-slate-600">No recent activity recorded</p>
            <p className="text-[11px] text-slate-400">
              New enrollments and sales will appear here in real-time.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {activities.map((act) => (
              <div
                key={act.id}
                className="p-3 border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-slate-300 rounded-xl flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs ${
                      act.type === "purchase"
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        : "bg-blue-50 text-blue-600 border border-blue-100"
                    }`}
                  >
                    {act.type === "purchase" ? (
                      <DollarSign className="w-4 h-4" />
                    ) : (
                      <UserCheck className="w-4 h-4" />
                    )}
                  </div>

                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{act.title}</span>
                      {act.amount !== undefined && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100 text-emerald-800">
                          +{formatCurrency(act.amount)}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">{act.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium shrink-0">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  <span>{formatDate(act.date)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
