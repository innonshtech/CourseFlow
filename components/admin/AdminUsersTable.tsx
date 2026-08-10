"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Search, Users, Loader2 } from "lucide-react";
import { adminDashboardClientService } from "@/services/admin-dashboard";
import { Role } from "@/types/auth";
import { Button } from "@/components/ui/Button";

export function AdminUsersTable() {
  const [users, setUsers] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await adminDashboardClientService.getUsers({
        role: roleFilter,
        search,
        page,
        limit: 15,
      });
      if (res.data) {
        setUsers(res.data.users);
        setTotal(res.data.total);
      }
    } catch (error) {
      console.error("Failed to load users", error);
    } finally {
      setIsLoading(false);
    }
  }, [roleFilter, search, page]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleRoleToggle = async (userId: string, currentRole: string) => {
    setUpdatingId(userId);
    try {
      const nextRole = currentRole === Role.STUDENT ? Role.CREATOR : Role.STUDENT;
      await adminDashboardClientService.updateUserRole(userId, nextRole);
      await fetchUsers();
    } catch {
      alert("Failed to update user role");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" /> Platform Users Management
          </h3>
          <p className="text-sm text-slate-600 mt-1">Manage students, creators, and admin accounts</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search user name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 w-52 sm:w-64"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Roles</option>
            <option value="STUDENT">Students</option>
            <option value="CREATOR">Creators</option>
            <option value="ADMIN">Admins</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="py-16 text-center space-y-3">
          <Loader2 className="w-6 h-6 text-blue-600 animate-spin mx-auto" />
          <p className="text-sm font-semibold text-slate-500">Loading user accounts...</p>
        </div>
      ) : users.length === 0 ? (
        <div className="py-12 text-center space-y-2 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <Users className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-600">No users found</p>
          <p className="text-xs text-slate-400">Try adjusting your search query or role filter.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
                <th className="py-3.5 px-4">User</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Joined Date</th>
                <th className="py-3.5 px-4">Enrollments / Courses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center overflow-hidden relative shrink-0 border border-blue-200">
                        {u.profileImage ? (
                          <Image src={u.profileImage} alt={u.name} fill className="object-cover" unoptimized />
                        ) : (
                          u.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{u.name}</p>
                        <p className="text-xs text-slate-500 truncate">{u.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-bold border ${
                        u.role === Role.ADMIN
                          ? "bg-purple-50 text-purple-700 border-purple-200"
                          : u.role === Role.CREATOR
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                          : "bg-blue-50 text-blue-700 border-blue-200"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-slate-600">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-4 px-4 text-slate-700 font-semibold">
                    {u.role === Role.CREATOR
                      ? `${u._count.courses} Courses Created`
                      : `${u._count.enrollments} Enrolled`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
