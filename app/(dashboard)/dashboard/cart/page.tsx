"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Trash2, Compass, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItemCard } from "@/components/cart/CartItemCard";
import { CartSummaryCard } from "@/components/cart/CartSummary";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Role } from "@/types/auth";
import { Button } from "@/components/ui/Button";

export default function StudentCartPage() {
  return (
    <ProtectedRoute allowedRoles={[Role.STUDENT]}>
      <CartContent />
    </ProtectedRoute>
  );
}

function CartContent() {
  const {
    cartItems,
    count,
    selectedCount,
    isAllSelected,
    toggleSelectAll,
    isLoading,
    clearCart,
  } = useCart();
  const [isClearing, setIsClearing] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleClear = async () => {
    setIsClearing(true);
    try {
      await clearCart();
    } finally {
      setIsClearing(false);
      setShowClearConfirm(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Shopping Cart
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-100 text-blue-700">
                {count} {count === 1 ? "course" : "courses"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Review your items, choose courses to checkout, and apply discount coupons.
            </p>
          </div>
        </div>

        {/* Clear Cart Button */}
        {count > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowClearConfirm(true)}
            disabled={isClearing}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200 text-xs shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Cart</span>
          </Button>
        )}
      </div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex gap-4 animate-pulse"
              >
                <div className="w-36 aspect-video bg-slate-100 rounded-xl shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-3 bg-slate-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 animate-pulse">
              <div className="h-5 bg-slate-200 rounded w-1/2" />
              <div className="h-10 bg-slate-100 rounded-xl" />
              <div className="h-20 bg-slate-100 rounded-xl" />
            </div>
          </div>
        </div>
      )}

      {/* Main Cart Grid */}
      {!isLoading && count > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {/* Select All Controls Bar */}
            <div className="bg-white px-5 py-3.5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
              <label
                className="flex items-center gap-3 cursor-pointer select-none"
                title={isAllSelected ? "Deselect all courses" : "Select all courses"}
              >
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={toggleSelectAll}
                  className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer accent-blue-600"
                />
                <span className="text-sm font-bold text-slate-900">
                  Select All ({count} {count === 1 ? "course" : "courses"})
                </span>
              </label>

              <span className="text-xs font-semibold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                {selectedCount} of {count} selected
              </span>
            </div>

            {cartItems.map((item) => (
              <CartItemCard key={item.cartItemId} course={item.course} />
            ))}
          </div>

          {/* Order Summary & Coupon Form */}
          <div className="lg:col-span-1 sticky top-24">
            <CartSummaryCard />
          </div>
        </div>
      )}

      {/* Cart Empty State */}
      {!isLoading && count === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center max-w-lg mx-auto space-y-4 my-8">
          <div className="w-16 h-16 rounded-3xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
            <ShoppingCart className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">Your Cart is Empty</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Looks like you haven&apos;t added any courses to your shopping cart yet. Browse our published courses to start learning!
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/dashboard/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Explore All Courses</span>
            </Link>
          </div>
        </div>
      )}

      {/* Clear Cart Confirmation Dialog */}
      {showClearConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs"
          onClick={() => setShowClearConfirm(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl p-6 max-w-sm w-full shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-base font-bold text-slate-900">Clear Shopping Cart?</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to remove all {count} courses from your cart?
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowClearConfirm(false)}
                disabled={isClearing}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleClear}
                isLoading={isClearing}
              >
                Confirm Clear
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
