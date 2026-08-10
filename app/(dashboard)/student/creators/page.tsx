"use client";

import React, { useState, useEffect } from "react";
import { UserCheck, Search, Loader2 } from "lucide-react";
import { CreatorProfile } from "@/types/creator";
import { creatorClientService } from "@/services/creator";
import { CreatorCard } from "@/components/discovery/CreatorCard";

export default function StudentCreatorsListingPage() {
  const [creators, setCreators] = useState<CreatorProfile[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    creatorClientService
      .getCreators(50)
      .then((res) => {
        const creatorList = (res.data as any)?.creators || (Array.isArray(res.data) ? res.data : []);
        setCreators(creatorList);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredCreators = creators.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      (c.displayName && c.displayName.toLowerCase().includes(search.toLowerCase())) ||
      (c.bio && c.bio.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
            <UserCheck className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            Verified Educators
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Explore Course Creators & Instructors
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
          Discover verified instructors, software engineers, and domain experts publishing interactive masterclasses on Innonsh Edu.
        </p>

        {/* Search */}
        <div className="pt-2 max-w-md">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search creator by name or discipline..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white transition-all"
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="py-24 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Loading verified creator directory...</p>
        </div>
      ) : filteredCreators.length === 0 ? (
        <div className="py-16 text-center space-y-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-2xs max-w-md mx-auto">
          <UserCheck className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No creators available.</h3>
          <p className="text-xs text-slate-500">There are no approved instructors matching your search criteria right now.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCreators.map((creator) => (
            <CreatorCard
              key={creator.id}
              creator={creator}
              href={`/student/creators/${creator.id}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
