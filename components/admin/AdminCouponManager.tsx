"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Tag, Plus, Trash2, Loader2, AlertCircle } from "lucide-react";
import { adminDashboardClientService } from "@/services/admin-dashboard";
import { Button } from "@/components/ui/Button";

export function AdminCouponManager() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"PERCENTAGE" | "FIXED">("PERCENTAGE");
  const [discountValue, setDiscountValue] = useState("");
  const [usageLimit, setUsageLimit] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchCoupons = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await adminDashboardClientService.getCoupons();
      if (res.data) setCoupons(res.data);
    } catch (err) {
      console.error("Failed to load coupons", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

  const openCreateModal = () => {
    setCode("");
    setDiscountType("PERCENTAGE");
    setDiscountValue("");
    setUsageLimit("");
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof code !== "string" || !code.trim() || !discountValue) {
      setErrorMsg("Code and discount value are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      await adminDashboardClientService.createCoupon({
        code: code.trim(),
        discountType,
        discountValue,
        usageLimit,
      });

      setIsModalOpen(false);
      await fetchCoupons();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to create coupon";
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      await adminDashboardClientService.toggleCouponStatus(id, !currentStatus);
      await fetchCoupons();
    } catch (err) {
      alert("Failed to toggle coupon status");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this coupon?")) return;
    try {
      await adminDashboardClientService.deleteCoupon(id);
      await fetchCoupons();
    } catch (err) {
      alert("Failed to delete coupon");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Tag className="w-5 h-5 text-amber-600" /> Platform Coupon Management
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Create discount promo codes and manage activation state</p>
        </div>

        <Button type="button" onClick={openCreateModal} className="bg-amber-600 hover:bg-amber-700 text-white text-xs">
          <Plus className="w-4 h-4 mr-1.5" /> Create Coupon
        </Button>
      </div>

      {isLoading ? (
        <div className="py-16 text-center space-y-2">
          <Loader2 className="w-6 h-6 text-amber-600 animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">Loading coupons...</p>
        </div>
      ) : coupons.length === 0 ? (
        <div className="py-12 text-center space-y-2 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <Tag className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-xs font-semibold text-slate-600">No coupons active</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold uppercase text-slate-400">
                <th className="py-3 px-3">Code</th>
                <th className="py-3 px-3">Discount</th>
                <th className="py-3 px-3">Usage Limit</th>
                <th className="py-3 px-3">Used Count</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {coupons.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-3">
                    <span className="px-2.5 py-1 font-mono font-bold bg-amber-50 text-amber-800 rounded-lg border border-amber-200/80">
                      {c.code}
                    </span>
                  </td>

                  <td className="py-3 px-3 font-bold text-slate-900">
                    {c.isPercentage ? `${c.discount}% OFF` : `₹${c.discount} OFF`}
                  </td>

                  <td className="py-3 px-3 text-slate-600">
                    {c.maxUses ? `${c.maxUses} uses` : "Unlimited"}
                  </td>

                  <td className="py-3 px-3 text-slate-600 font-semibold">
                    {c.usedCount || 0} times
                  </td>

                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        c.isActive
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                          : "bg-slate-100 text-slate-500 border-slate-200"
                      }`}
                    >
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-right space-x-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => handleToggleStatus(c.id, c.isActive)}
                      className="text-[11px] font-bold"
                    >
                      {c.isActive ? "Deactivate" : "Activate"}
                    </Button>

                    <button
                      type="button"
                      onClick={() => handleDelete(c.id)}
                      className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                      title="Delete Coupon"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-md w-full space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-base font-bold text-slate-900">Create New Coupon Code</h4>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Coupon Code *</label>
                <input
                  type="text"
                  placeholder="e.g. SUMMER25"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white uppercase font-mono font-bold"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Type *</label>
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white font-bold"
                  >
                    <option value="PERCENTAGE">Percentage (%)</option>
                    <option value="FIXED">Fixed Amount (₹)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Discount Value *</label>
                  <input
                    type="number"
                    placeholder="20"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Usage Limit (Max Uses)</label>
                <input
                  type="number"
                  placeholder="e.g. 100"
                  value={usageLimit}
                  onChange={(e) => setUsageLimit(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="bg-amber-600 hover:bg-amber-700 text-white">
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Coupon"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
