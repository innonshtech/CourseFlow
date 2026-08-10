"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { GraduationCap, Search, Loader2, Mail, Calendar, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { ApiResponse } from "@/types/api";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  _count?: {
    enrollments: number;
  };
}

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<UserRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsLoading(true);
    axios
      .get<ApiResponse<{ users: UserRecord[] }>>("/api/admin/users?role=STUDENT")
      .then((res) => {
        if (res.data?.data?.users) {
          setStudents(res.data.data.users);
        }
      })
      .catch(() => {})
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Student Directory & Management
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-100 text-blue-700">
                {students.length} {students.length === 1 ? "student" : "students"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Overview of registered platform learners and student accounts.
            </p>
          </div>
        </div>

        <div className="w-full sm:w-72">
          <Input
            type="text"
            placeholder="Search student by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            className="h-10 text-xs"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="py-24 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
          <p className="text-xs font-semibold text-slate-600">Loading student directory...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-2">
          <GraduationCap className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-sm font-bold text-slate-900">No Students Found</h3>
          <p className="text-xs text-slate-500">No student accounts match your search filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center border border-blue-200">
                    {s.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-blue-50 text-blue-700 rounded-full border border-blue-200">
                    {s.role}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">{s.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 font-medium truncate">
                    <Mail className="w-3.5 h-3.5 text-slate-400" /> {s.email}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                  {s._count?.enrollments ?? 0} Enrollments
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Joined {new Date(s.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
