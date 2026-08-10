"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, Ticket, X, ShieldCheck, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/utils/currency";
import { Button } from "@/components/ui/Button";

export function CartSummaryCard() {
  const { selectedSummary, coupon, applyCoupon, removeCoupon, selectedCount, count } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  const isValidCouponInput = typeof couponCode === "string" && couponCode.trim().length > 0;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidCouponInput || isApplying) return;

    setIsApplying(true);
    try {
      const success = await applyCoupon(couponCode.trim());
      if (success) {
        setCouponCode("");
      }
    } finally {
      setIsApplying(false);
    }
  };

  const handleRemoveCoupon = async () => {
    setIsRemoving(true);
    try {
      await removeCoupon();
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-base font-bold text-slate-900">Order Summary</h2>
        <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
          {selectedCount} {selectedCount === 1 ? "course" : "courses"} selected
        </span>
      </div>

      {/* Coupon Form */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <Ticket className="w-3.5 h-3.5 text-blue-600" />
          <span>Apply Coupon Code</span>
        </label>

        {coupon ? (
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-extrabold flex items-center justify-center text-[10px]">
                %
              </span>
              <div>
                <p className="font-extrabold text-emerald-900 tracking-wider">
                  {coupon.code}
                </p>
                <p className="text-[11px] text-emerald-700">
                  {coupon.isPercentage
                    ? `${coupon.discount}% OFF applied`
                    : `${formatPrice(coupon.discount)} OFF applied`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRemoveCoupon}
              disabled={isRemoving}
              className="p-1 text-emerald-700 hover:text-red-600 transition-colors"
              title="Remove Coupon"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyCoupon} className="flex gap-2">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="e.g. WELCOME50"
              disabled={count === 0}
              className="flex-1 h-10 px-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold uppercase tracking-wider text-slate-900 placeholder:text-slate-400 placeholder:normal-case outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-100"
            />
            <Button
              type="submit"
              variant="secondary"
              size="sm"
              isLoading={isApplying}
              disabled={!isValidCouponInput || count === 0}
              className="h-10 text-xs font-bold shrink-0"
            >
              Apply
            </Button>
          </form>
        )}
      </div>

      {/* Price Calculations in ₹ for Selected Items */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs">
        <div className="flex items-center justify-between text-slate-600">
          <span>Original Price ({selectedCount} items)</span>
          <span className="font-semibold text-slate-900">
            {formatPrice(selectedSummary.totalMrp)}
          </span>
        </div>

        {selectedSummary.totalDiscount > 0 && (
          <div className="flex items-center justify-between text-emerald-600">
            <span>Course Discount</span>
            <span className="font-semibold">
              -{formatPrice(selectedSummary.totalDiscount)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-slate-600">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-900">
            {formatPrice(selectedSummary.subtotal)}
          </span>
        </div>

        {selectedSummary.couponDiscount > 0 && (
          <div className="flex items-center justify-between text-emerald-600">
            <span>Coupon Discount</span>
            <span className="font-bold">
              -{formatPrice(selectedSummary.couponDiscount)}
            </span>
          </div>
        )}

        <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-sm">
          <span className="font-bold text-slate-900">Total Amount</span>
          <span className="text-xl font-extrabold text-blue-600">
            {formatPrice(selectedSummary.finalAmount)}
          </span>
        </div>
      </div>

      {/* Checkout Action */}
      <div className="space-y-3 pt-2">
        {selectedCount === 0 ? (
          <div className="space-y-2">
            <Button
              variant="primary"
              fullWidth
              disabled
              className="h-12 text-sm font-bold opacity-60 flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

            <p className="text-xs font-semibold text-amber-600 bg-amber-50 p-2.5 rounded-xl border border-amber-200 flex items-center justify-center gap-1.5 text-center">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Please select at least one course to continue.</span>
            </p>
          </div>
        ) : (
          <Link href="/dashboard/checkout" className="block">
            <Button
              variant="primary"
              fullWidth
              className="h-12 text-sm font-bold shadow-md shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout ({selectedCount})</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Safe & Secure 256-bit SSL Checkout</span>
        </div>
      </div>
    </div>
  );
}
