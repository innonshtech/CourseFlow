"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import axios from "axios";
import {
  UserCheck,
  Search,
  Loader2,
  Mail,
  Calendar,
  BookOpen,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Clock,
  Eye,
  X,
  Phone,
  Filter,
  Users,
  Star,
  ArrowUpDown,
  UserX,
} from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { CreatorVerificationStatus } from "@/types/auth";

interface CreatorRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  bio?: string | null;
  profileImage?: string | null;
  phone?: string | null;
  creatorDescription?: string | null;
  displayName?: string | null;
  verificationStatus: CreatorVerificationStatus;
  approvedAt?: string | null;
  approvedBy?: string | null;
  rejectionReason?: string | null;
  createdAt: string;
  totalCourses?: number;
  totalReviews?: number;
  totalStudents?: number;
  averageRating?: number;
  _count?: {
    createdCourses: number;
  };
}

interface CreatorCounts {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
  suspended: number;
}

export default function AdminCreatorsPage() {
  const [creators, setCreators] = useState<CreatorRecord[]>([]);
  const [globalCounts, setGlobalCounts] = useState<CreatorCounts>({
    total: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
    suspended: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [sortOption, setSortOption] = useState<string>("newest");

  // Modals state
  const [selectedCreator, setSelectedCreator] = useState<CreatorRecord | null>(null);
  const [viewProfileModal, setViewProfileModal] = useState(false);
  const [rejectModal, setRejectModal] = useState(false);
  const [rejectionReasonInput, setRejectionReasonInput] = useState("");
  const [isSubmittingAction, setIsSubmittingAction] = useState(false);

  const fetchCreators = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await axios.get<{
        data: {
          creators: CreatorRecord[];
          counts?: CreatorCounts;
        };
      }>(
        `/api/admin/creators?status=${statusFilter}&search=${encodeURIComponent(searchQuery)}&sort=${sortOption}`
      );
      if (res.data?.data) {
        if (res.data.data.creators) {
          setCreators(res.data.data.creators);
        }
        if (res.data.data.counts) {
          setGlobalCounts(res.data.data.counts);
        }
      }
    } catch (err) {
      console.error("Failed to load creators", err);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, searchQuery, sortOption]);

  useEffect(() => {
    fetchCreators();
  }, [fetchCreators]);

  const handleVerifyAction = async (id: string, status: CreatorVerificationStatus, reason?: string) => {
    setIsSubmittingAction(true);
    try {
      await axios.patch(`/api/admin/creators/${id}/verify`, {
        status,
        rejectionReason: reason,
      });
      await fetchCreators();
      setRejectModal(false);
      setRejectionReasonInput("");
      if (selectedCreator?.id === id) {
        setSelectedCreator((prev) =>
          prev
            ? {
                ...prev,
                verificationStatus: status,
                rejectionReason: reason || null,
              }
            : null
        );
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update creator verification status.");
    } finally {
      setIsSubmittingAction(false);
    }
  };

  const getStatusBadge = (status?: CreatorVerificationStatus) => {
    const s = status || CreatorVerificationStatus.PENDING;
    switch (s) {
      case CreatorVerificationStatus.APPROVED:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Approved
          </span>
        );
      case CreatorVerificationStatus.REJECTED:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-red-100 text-red-800 border border-red-200 shadow-2xs">
            <XCircle className="w-3.5 h-3.5 text-red-600" /> Rejected
          </span>
        );
      case CreatorVerificationStatus.SUSPENDED:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-slate-200 text-slate-800 border border-slate-300 shadow-2xs">
            <ShieldAlert className="w-3.5 h-3.5 text-slate-600" /> Suspended
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-200 shadow-2xs">
            <Clock className="w-3.5 h-3.5 text-amber-600" /> Pending Verification
          </span>
        );
    }
  };

  // Horizontal Filter Tabs using Global Database Counts
  const filterTabs = [
    { label: "All", value: "ALL", count: globalCounts.total },
    { label: "Approved", value: CreatorVerificationStatus.APPROVED, count: globalCounts.approved },
    { label: "Pending", value: CreatorVerificationStatus.PENDING, count: globalCounts.pending },
    { label: "Rejected", value: CreatorVerificationStatus.REJECTED, count: globalCounts.rejected },
    { label: "Suspended", value: CreatorVerificationStatus.SUSPENDED, count: globalCounts.suspended },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Top Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center shrink-0 shadow-2xs">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Creator Verification & Directory Hub
            </h1>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Review instructor applications, approve verified creators, monitor ratings & courses, and manage platform permissions.
            </p>
          </div>
        </div>

        {/* Search input */}
        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search creator by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-purple-500 transition-all font-medium"
            />
          </div>
        </div>
      </div>

      {/* 4 SEPARATE SUMMARY STAT CARDS AT THE TOP (INVARIANT GLOBAL DATABASE COUNTS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Creators</span>
            <span className="text-3xl font-black text-slate-900 tracking-tight">{globalCounts.total}</span>
            <p className="text-[11px] text-slate-500 font-medium">Platform creators</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Approved Creators</span>
            <span className="text-3xl font-black text-emerald-600 tracking-tight">{globalCounts.approved}</span>
            <p className="text-[11px] text-emerald-700 font-medium">Verified instructors</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Pending Verification</span>
            <span className="text-3xl font-black text-amber-600 tracking-tight">{globalCounts.pending}</span>
            <p className="text-[11px] text-amber-700 font-medium">Awaiting review</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Rejected Creators</span>
            <span className="text-3xl font-black text-red-600 tracking-tight">{globalCounts.rejected}</span>
            <p className="text-[11px] text-red-700 font-medium">Declined applications</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* ── HORIZONTAL CLICKABLE FILTER TABS WITH GLOBAL COUNTERS & SORT TOOLBAR ── */}
      <div className="bg-white p-4 px-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs">
        {/* Horizontal Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-slate-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5 mr-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>

          {filterTabs.map((tab) => {
            const isActive = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all duration-150 flex items-center gap-1.5 border cursor-pointer ${
                  isActive
                    ? "bg-purple-600 text-white border-purple-600 shadow-xs"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-400 uppercase tracking-wider text-[11px] flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5" /> Sort By:
          </span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="highest_rated">Highest Rated</option>
            <option value="most_courses">Most Courses Published</option>
          </select>
        </div>
      </div>

      {/* ── CREATOR CARDS GRID (3-Col Desktop, 2-Col Tablet, 1-Col Mobile) ─ */}
      {isLoading ? (
        <div className="py-28 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-purple-600 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Loading creator directory...</p>
        </div>
      ) : creators.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center max-w-md mx-auto space-y-3 shadow-xs">
          <UserX className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No Creators Found</h3>
          <p className="text-xs text-slate-500">No creator accounts match your active search query or filter selection.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {creators.map((c) => {
            const currentStatus = c.verificationStatus || CreatorVerificationStatus.PENDING;
            const coursesCount = c.totalCourses ?? c._count?.createdCourses ?? 0;
            const reviewsCount = c.totalReviews ?? 0;
            const rating = c.averageRating ? c.averageRating.toFixed(1) : "0.0";

            return (
              <div
                key={c.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 group"
              >
                {/* Profile Picture, Name, Email */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {c.profileImage ? (
                      <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-purple-200 shrink-0 shadow-2xs group-hover:scale-105 transition-transform duration-300">
                        <Image src={c.profileImage} alt={c.name} fill className="object-cover" unoptimized />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-extrabold text-lg flex items-center justify-center border-2 border-white shadow-2xs shrink-0 group-hover:scale-105 transition-transform duration-300">
                        {c.name ? c.name.charAt(0).toUpperCase() : "C"}
                      </div>
                    )}

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <h3 className="text-base font-extrabold text-slate-900 truncate">{c.name}</h3>
                      <p className="text-xs text-slate-500 font-medium flex items-center gap-1 truncate">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {c.email}
                      </p>
                    </div>
                  </div>

                  {/* Verification Status Badge */}
                  <div className="pt-1 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Status:</span>
                    {getStatusBadge(c.verificationStatus)}
                  </div>
                </div>

                {/* Published Courses, Average Rating, Registration Date */}
                <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> Published Courses
                    </span>
                    <span className="font-extrabold text-slate-900">{coursesCount} Courses</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> Average Rating
                    </span>
                    <span className="font-bold text-slate-900">
                      {rating} <span className="text-slate-400 font-medium text-[11px]">({reviewsCount})</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> Registration Date
                    </span>
                    <span className="font-bold text-slate-800">{new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Buttons Bar */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCreator(c);
                        setViewProfileModal(true);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors border border-slate-200 shadow-2xs cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-slate-600" /> View Profile
                    </button>

                    {currentStatus !== CreatorVerificationStatus.APPROVED && (
                      <button
                        type="button"
                        onClick={() => handleVerifyAction(c.id, CreatorVerificationStatus.APPROVED)}
                        disabled={isSubmittingAction}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-extrabold rounded-xl transition-colors shadow-2xs cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {currentStatus !== CreatorVerificationStatus.REJECTED && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCreator(c);
                          setRejectionReasonInput(c.rejectionReason || "");
                          setRejectModal(true);
                        }}
                        disabled={isSubmittingAction}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold rounded-xl transition-colors shadow-2xs cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    )}

                    {currentStatus !== CreatorVerificationStatus.SUSPENDED ? (
                      <button
                        type="button"
                        onClick={() => handleVerifyAction(c.id, CreatorVerificationStatus.SUSPENDED)}
                        disabled={isSubmittingAction}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl transition-colors shadow-2xs cursor-pointer"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" /> Suspend
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleVerifyAction(c.id, CreatorVerificationStatus.PENDING)}
                        disabled={isSubmittingAction}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold rounded-xl transition-colors border border-amber-200 shadow-2xs cursor-pointer"
                      >
                        <Clock className="w-3.5 h-3.5" /> Unsuspend
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── View Profile Modal ──────────────────────────────────────────── */}
      {viewProfileModal && selectedCreator && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => setViewProfileModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:bg-slate-100 text-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              {selectedCreator.profileImage ? (
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-purple-200 shrink-0 shadow-xs">
                  <Image
                    src={selectedCreator.profileImage}
                    alt={selectedCreator.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-black text-xl flex items-center justify-center border-2 border-white shadow-xs shrink-0">
                  {selectedCreator.name ? selectedCreator.name.charAt(0).toUpperCase() : "C"}
                </div>
              )}
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{selectedCreator.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{selectedCreator.email}</p>
                <div className="mt-1.5">{getStatusBadge(selectedCreator.verificationStatus)}</div>
              </div>
            </div>

            <div className="space-y-4 pt-2 border-t border-slate-100 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div>
                  <span className="font-bold text-slate-400 block uppercase tracking-wider text-[10px]">Joined Date</span>
                  <span className="font-semibold text-slate-900">
                    {new Date(selectedCreator.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-400 block uppercase tracking-wider text-[10px]">Total Courses</span>
                  <span className="font-semibold text-slate-900">
                    {selectedCreator.totalCourses ?? selectedCreator._count?.createdCourses ?? 0}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-400 block uppercase tracking-wider text-[10px]">Average Rating</span>
                  <span className="font-semibold text-slate-900 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    {selectedCreator.averageRating ? selectedCreator.averageRating.toFixed(1) : "0.0"}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-400 block uppercase tracking-wider text-[10px]">Total Students</span>
                  <span className="font-semibold text-slate-900">
                    {selectedCreator.totalStudents ?? 0}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">Biography:</h4>
                <p className="bg-slate-50 p-3 rounded-xl text-slate-600 leading-relaxed border border-slate-100">
                  {selectedCreator.bio || "No bio provided."}
                </p>
              </div>

              {selectedCreator.rejectionReason && (
                <div className="bg-red-50 border border-red-200 p-3.5 rounded-2xl">
                  <h4 className="font-bold text-red-900 mb-0.5">Rejection Reason:</h4>
                  <p className="text-red-800">{selectedCreator.rejectionReason}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="button"
                onClick={() => setViewProfileModal(false)}
                className="bg-slate-900 text-white font-bold"
              >
                Close Profile
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ── Reject Reason Input Modal ───────────────────────────────────── */}
      {rejectModal && selectedCreator && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full p-6 space-y-5 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setRejectModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Reject Creator Application</h3>
                <p className="text-xs text-slate-500">{selectedCreator.name} ({selectedCreator.email})</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Reason for Rejection <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={4}
                value={rejectionReasonInput}
                onChange={(e) => setRejectionReasonInput(e.target.value)}
                placeholder="Enter specific feedback or reasons for rejecting this creator application..."
                className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 placeholder:text-slate-400"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setRejectModal(false)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!rejectionReasonInput.trim() || isSubmittingAction}
                onClick={() =>
                  handleVerifyAction(
                    selectedCreator.id,
                    CreatorVerificationStatus.REJECTED,
                    rejectionReasonInput
                  )
                }
                className="px-5 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 shadow-xs"
              >
                {isSubmittingAction && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
