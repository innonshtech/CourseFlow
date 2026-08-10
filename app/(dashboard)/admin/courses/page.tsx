"use client";

import React from "react";
import { AdminCoursesTable } from "@/components/admin/AdminCoursesTable";

export default function AdminCoursesPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      <AdminCoursesTable />
    </div>
  );
}
