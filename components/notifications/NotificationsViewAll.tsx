"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  Trash2,
  ExternalLink,
  Inbox,
  Filter,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NotificationItem } from "@/types/notification";
import { formatTimeAgo } from "@/lib/time-ago";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

export function NotificationsViewAll() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const fetchNotifications = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/notifications");
      if (!res.ok) return;
      const data = await res.json();
      if (data.success && data.data) {
        const list = Array.isArray(data.data) ? data.data : (data.data.notifications || []);
        const unread = typeof data.data.unreadCount === "number" ? data.data.unreadCount : list.filter((n: NotificationItem) => !n.isRead).length;
        setNotifications(list);
        setUnreadCount(unread);
      }
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
      toast.error("Failed to load notifications");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handleMarkAsRead = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
      await fetch(`/api/notifications/${id}`, { method: "PATCH" });
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
      await fetch("/api/notifications/mark-all-read", { method: "PATCH" });
      toast.success("All notifications marked as read");
    } catch (err) {
      console.error("Failed to mark all notifications as read:", err);
      toast.error("Failed to mark notifications as read");
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const target = notifications.find((n) => n.id === id);
      setNotifications((prev) => prev.filter((n) => n.id !== id));
      if (target && !target.isRead) {
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }
      await fetch(`/api/notifications/${id}`, { method: "DELETE" });
      toast.success("Notification deleted");
    } catch (err) {
      console.error("Failed to delete notification:", err);
    }
  };

  const handleDeleteAll = async () => {
    try {
      setNotifications([]);
      setUnreadCount(0);
      await fetch("/api/notifications", { method: "DELETE" });
      toast.success("All notifications deleted");
    } catch (err) {
      console.error("Failed to delete all notifications:", err);
    }
  };

  const handleItemClick = (n: NotificationItem) => {
    if (!n.isRead) {
      handleMarkAsRead(n.id);
    }
    if (n.link) {
      router.push(n.link);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "unread") return !n.isRead;
    return true;
  });

  const getTypeBadgeStyle = (type: string) => {
    switch (type) {
      case "WELCOME":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "STUDENT_ENROLLED":
      case "NEW_STUDENT_ENROLLED":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "COURSE_APPROVED":
      case "CREATOR_VERIFICATION":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "COURSE_REJECTED":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "NEW_REVIEW":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Bell className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Notifications
            </h1>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                {unreadCount} unread
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Stay updated on your learning, enrollment, and account updates.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={fetchNotifications}
            className="text-xs font-bold border-slate-200"
          >
            <RefreshCw className={cn("w-3.5 h-3.5 mr-1.5", isLoading && "animate-spin")} />
            <span>Refresh</span>
          </Button>

          {unreadCount > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleMarkAllRead}
              className="text-xs font-bold text-blue-600 border-blue-200 hover:bg-blue-50"
            >
              <CheckCheck className="w-3.5 h-3.5 mr-1.5" />
              <span>Mark all read</span>
            </Button>
          )}

          {notifications.length > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDeleteAll}
              className="text-xs font-bold text-rose-600 border-rose-200 hover:bg-rose-50"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" />
              <span>Clear all</span>
            </Button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={cn(
            "px-4 py-2 text-xs font-bold rounded-xl transition-all",
            filter === "all"
              ? "bg-slate-900 text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          )}
        >
          All ({notifications.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("unread")}
          className={cn(
            "px-4 py-2 text-xs font-bold rounded-xl transition-all",
            filter === "unread"
              ? "bg-blue-600 text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          )}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Notification List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs divide-y divide-slate-100 overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-sm font-medium text-slate-400">
            Loading notifications…
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="p-16 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Inbox className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800">
              {filter === "unread" ? "No unread notifications" : "No notifications found"}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
              {filter === "unread"
                ? "You're all caught up! Check back later for new updates."
                : "You don't have any notifications at the moment."}
            </p>
          </div>
        ) : (
          filteredNotifications.map((n) => (
            <div
              key={n.id}
              onClick={() => handleItemClick(n)}
              className={cn(
                "p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors cursor-pointer group",
                n.isRead ? "bg-white hover:bg-slate-50/80" : "bg-blue-50/30 hover:bg-blue-50/70"
              )}
            >
              <div className="flex items-start gap-3.5 min-w-0 flex-1">
                {/* Dot */}
                <div className="pt-1 shrink-0">
                  <span
                    className={cn(
                      "block w-2.5 h-2.5 rounded-full transition-colors",
                      n.isRead ? "bg-slate-200" : "bg-blue-600 shadow-xs"
                    )}
                  />
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center flex-wrap gap-2">
                    <h3
                      className={cn(
                        "text-sm font-bold leading-tight",
                        n.isRead ? "text-slate-800" : "text-slate-900"
                      )}
                    >
                      {n.title}
                    </h3>
                    <span
                      className={cn(
                        "px-2 py-0.5 text-[10px] font-bold rounded-md border capitalize",
                        getTypeBadgeStyle(n.type)
                      )}
                    >
                      {n.type.replace(/_/g, " ").toLowerCase()}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {n.message}
                  </p>

                  <p className="text-[11px] text-slate-400 font-semibold pt-0.5">
                    {formatTimeAgo(n.createdAt)}
                  </p>
                </div>
              </div>

              {/* Right Side Actions */}
              <div className="flex items-center gap-2 shrink-0 sm:self-center">
                {n.link && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleItemClick(n);
                    }}
                    className="text-xs font-bold text-blue-600 border-blue-200 hover:bg-blue-50"
                  >
                    <span>View</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </Button>
                )}

                {!n.isRead && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleMarkAsRead(n.id, e)}
                    title="Mark as read"
                    className="text-slate-500 hover:text-blue-600"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </Button>
                )}

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={(e) => handleDelete(n.id, e)}
                  title="Delete notification"
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
