"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, ArrowRight, BookOpen } from "lucide-react";
import { formatPrice } from "@/utils/currency";

interface CartSummaryItem {
  id: string;
  courseId: string;
  title: string;
  price: number;
  discountPrice: number | null;
  thumbnailUrl: string | null;
}

interface CartSummaryWidgetProps {
  summary: {
    count: number;
    totalAmount: number;
    items: CartSummaryItem[];
  };
}

export function CartSummaryWidget({ summary }: CartSummaryWidgetProps) {
  const { count, totalAmount, items } = summary;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xs">
              <ShoppingCart className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Cart Summary</h3>
          </div>
          <p className="text-xs text-slate-500">Items waiting in your shopping cart</p>
        </div>

        <Link
          href="/dashboard/cart"
          className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          View Cart ({count}) <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="py-8 text-center space-y-2 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
          <p className="text-xs font-semibold text-slate-600">Your cart is empty</p>
          <p className="text-[11px] text-slate-400">Add courses to your cart to enroll.</p>
          <Link
            href="/dashboard/courses"
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg mt-1"
          >
            Shop Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-10 rounded-lg bg-slate-200 overflow-hidden shrink-0">
                  {item.thumbnailUrl ? (
                    <Image src={item.thumbnailUrl} alt={item.title} fill className="object-cover" unoptimized />
                  ) : (
                    <div className="w-full h-full bg-amber-600 text-white text-[9px] font-bold flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate max-w-[160px] sm:max-w-[200px]">
                    {item.title}
                  </h4>
                  <span className="text-xs font-bold text-amber-700">
                    {formatPrice(item.discountPrice ?? item.price)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Subtotal</span>
              <p className="text-base font-extrabold text-slate-900">{formatPrice(totalAmount)}</p>
            </div>

            <Link
              href="/dashboard/checkout"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
