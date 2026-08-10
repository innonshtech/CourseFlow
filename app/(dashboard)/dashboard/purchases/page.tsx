"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { Receipt, PlayCircle, Loader2, CheckCircle2, ShoppingBag, ArrowRight } from "lucide-react";
import { formatPrice } from "@/utils/currency";
import { ApiResponse } from "@/types/api";

interface PaymentRecord {
  id: string;
  orderId: string;
  amount: number;
  currency: string;
  status: string;
  razorpayPaymentId: string | null;
  createdAt: string;
  order?: {
    id: string;
    totalAmount: number;
    status: string;
    items: Array<{
      id: string;
      price: number;
      course: {
        id: string;
        title: string;
        thumbnailUrl: string | null;
        price: number;
      };
    }>;
  };
}

export default function StudentPurchasesPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get<ApiResponse<PaymentRecord[]>>("/api/payments")
      .then((res) => {
        if (res.data?.data) {
          setPayments(res.data.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
            <Receipt className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Purchases & Orders
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-100 text-blue-700">
                {payments.length} {payments.length === 1 ? "order" : "orders"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              View your transaction history, receipts, and course access.
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/courses"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Browse Catalog</span>
        </Link>
      </div>

      {/* Main Content */}
      {isLoading ? (
        <div className="py-24 text-center text-slate-400 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
          <p className="text-xs font-semibold text-slate-600">Loading purchase history...</p>
        </div>
      ) : payments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto space-y-4 my-8">
          <div className="w-16 h-16 rounded-3xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
            <Receipt className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">No Orders Found</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              You haven&apos;t placed any course orders yet. Browse our catalog to purchase courses.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/dashboard/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <span>Explore Courses</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {payments.map((pmt) => (
            <div
              key={pmt.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-slate-900">
                      Order #{pmt.orderId.slice(-8).toUpperCase()}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700 uppercase flex items-center gap-1 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" /> Completed
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {new Date(pmt.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-400 font-medium uppercase block">Total Amount</span>
                  <span className="text-lg font-extrabold text-slate-900">
                    {pmt.amount === 0 ? "FREE" : formatPrice(pmt.amount)}
                  </span>
                </div>
              </div>

              {/* Items List */}
              {pmt.order?.items && pmt.order.items.length > 0 && (
                <div className="space-y-3 pt-1">
                  {pmt.order.items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0 border border-blue-200">
                          <PlayCircle className="w-5 h-5" />
                        </div>

                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 truncate">
                            {item.course.title}
                          </h4>
                          <span className="text-[11px] text-slate-500 font-medium">
                            Price: {item.price === 0 ? "FREE" : formatPrice(item.price)}
                          </span>
                        </div>
                      </div>

                      <Link
                        href={`/dashboard/courses/${item.course.id}/learn`}
                        className="inline-flex items-center gap-1 h-8 px-3 text-xs font-bold text-blue-700 bg-white hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors shrink-0"
                      >
                        <span>Start Learning</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
