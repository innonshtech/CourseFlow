"use client";

import React from "react";
import { AdminUsersTable } from "@/components/admin/AdminUsersTable";

export default function AdminUsersPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      <AdminUsersTable />
    </div>
  );
}
