"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function StudentProfilePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard/settings");
  }, [router]);

  return (
    <div className="min-h-[400px] flex flex-col items-center justify-center gap-3">
      <LoadingSpinner size="lg" className="text-blue-600" />
      <p className="text-sm font-medium text-slate-500 animate-pulse">
        Redirecting to Settings...
      </p>
    </div>
  );
}
