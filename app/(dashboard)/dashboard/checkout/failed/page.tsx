"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { XCircle, RefreshCw, ShoppingCart, HelpCircle } from "lucide-react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Role } from "@/types/auth";

export default function CheckoutFailedPage() {
  return (
    <ProtectedRoute allowedRoles={[Role.STUDENT]}>
      <Suspense fallback={<div className="py-24 text-center text-slate-400">Loading order info...</div>}>
        <FailedContent />
      </Suspense>
    </ProtectedRoute>
  );
}

function FailedContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-sm text-center space-y-6">
        {/* Red Icon Badge */}
        <div className="w-20 h-20 rounded-full bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mx-auto shadow-xs">
          <XCircle className="w-10 h-10" />
        </div>

        {/* Titles */}
        <div className="space-y-2">
          <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-bold rounded-full">
            Payment Incomplete
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Payment Failed or Cancelled
          </h1>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            We couldn&apos;t verify your payment. No charges were made to your account. You can retry the payment or check your cart.
          </p>
        </div>

        {/* Order Details box */}
        {orderId && (
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 text-xs space-y-1">
            <span className="text-slate-400 font-medium block">Failed Order Reference</span>
            <span className="font-mono font-bold text-slate-800 tracking-wider text-xs">
              {orderId}
            </span>
          </div>
        )}

        {/* Retry & Cart Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row gap-3">
          <Link
            href="/dashboard/checkout"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry Payment</span>
          </Link>

          <Link
            href="/dashboard/cart"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Return to Cart</span>
          </Link>
        </div>

        <div className="pt-2 border-t border-slate-100 text-center">
          <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" />
            Need assistance? Contact support if money was deducted from your bank.
          </p>
        </div>
      </div>
    </div>
  );
}
