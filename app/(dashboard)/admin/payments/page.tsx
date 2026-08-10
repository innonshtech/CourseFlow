"use client";

import React from "react";
import { AdminPaymentsTable } from "@/components/admin/AdminPaymentsTable";

export default function AdminPaymentsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      <AdminPaymentsTable />
    </div>
  );
}
