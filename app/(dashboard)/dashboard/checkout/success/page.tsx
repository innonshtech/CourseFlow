"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, BookOpen, Compass, ArrowRight, ShieldCheck } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Role } from "@/types/auth";
import { useCart } from "@/context/CartContext";

export default function CheckoutSuccessPage() {
  return (
    <ProtectedRoute allowedRoles={[Role.STUDENT]}>
      <Suspense fallback={<div className="py-24 text-center text-slate-400">Loading receipt...</div>}>
        <SuccessContent />
      </Suspense>
    </ProtectedRoute>
  );
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const { refreshCart } = useCart();

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-sm text-center space-y-6">
        {/* Animated Green Badge */}
        <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
          <CheckCircle className="w-10 h-10" />
        </div>

        {/* Header Titles */}
        <div className="space-y-2">
          <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
            Payment Verified
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Enrollment Successful!
          </h1>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Thank you for your purchase! You now have lifetime access to all lessons and materials in your enrolled courses.
          </p>
        </div>

        {/* Order Details box */}
        {orderId && (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 text-xs space-y-1">
            <span className="text-slate-400 font-medium block">Order Reference ID</span>
            <span className="font-mono font-bold text-slate-800 tracking-wider text-xs">
              {orderId}
            </span>
          </div>
        )}

        {/* Features Checklist */}
        <div className="pt-2 border-t border-slate-100 text-left space-y-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Purchased courses automatically added to <strong>My Learning</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Purchased items automatically removed from your cart</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row gap-3">
          <Link
            href="/dashboard/my-learning"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>Go to My Learning</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/dashboard/courses"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>Explore More Courses</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
