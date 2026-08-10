"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { cartClientService, CartItem, AppliedCoupon, CartSummary } from "@/services/cart";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/hooks/useAuth";
import { Role } from "@/types/auth";
import { toast } from "sonner";
import axios from "axios";

const defaultSummary: CartSummary = {
  totalMrp: 0,
  totalDiscount: 0,
  subtotal: 0,
  couponDiscount: 0,
  finalAmount: 0,
};

interface CartContextType {
  cartItems: CartItem[];
  selectedCourseIds: Set<string>;
  isSelected: (courseId: string) => boolean;
  toggleSelectCourse: (courseId: string) => void;
  selectAll: () => void;
  deselectAll: () => void;
  toggleSelectAll: () => void;
  isAllSelected: boolean;
  selectedCount: number;
  selectedItems: CartItem[];
  selectedSummary: CartSummary;
  cartCourseIds: Set<string>;
  count: number;
  coupon: AppliedCoupon | null;
  summary: CartSummary;
  isLoading: boolean;
  isInCart: (courseId: string) => boolean;
  addToCart: (courseId: string) => Promise<boolean>;
  removeFromCart: (courseId: string) => Promise<boolean>;
  clearCart: () => Promise<boolean>;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => Promise<boolean>;
  moveFromWishlistToCart: (courseId: string) => Promise<boolean>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function calculateSelectedSummary(
  selectedItems: CartItem[],
  coupon: AppliedCoupon | null
): CartSummary {
  if (selectedItems.length === 0) {
    return defaultSummary;
  }

  let totalMrp = 0;
  let subtotal = 0;

  for (const item of selectedItems) {
    const c = item.course;
    const price = c.price;
    const currentPrice =
      c.discountPrice !== null && c.discountPrice !== undefined && c.discountPrice < c.price
        ? c.discountPrice
        : c.price;

    totalMrp += price;
    subtotal += currentPrice;
  }

  const totalDiscount = Math.max(0, totalMrp - subtotal);
  let couponDiscount = 0;

  if (coupon && subtotal > 0) {
    if (coupon.isPercentage) {
      couponDiscount = Math.round((subtotal * coupon.discount) / 100);
    } else {
      couponDiscount = Math.min(subtotal, coupon.discount);
    }
  }

  const finalAmount = Math.max(0, subtotal - couponDiscount);

  return {
    totalMrp,
    totalDiscount,
    subtotal,
    couponDiscount,
    finalAmount,
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const { removeFromWishlist } = useWishlist();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const [summary, setSummary] = useState<CartSummary>(defaultSummary);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedCourseIds, setSelectedCourseIds] = useState<Set<string>>(new Set());

  const isStudent = isAuthenticated && user?.role === Role.STUDENT;

  const fetchCart = useCallback(async () => {
    if (!isStudent) {
      setCartItems([]);
      setCoupon(null);
      setSummary(defaultSummary);
      setSelectedCourseIds(new Set());
      return;
    }
    setIsLoading(true);
    try {
      const res = await cartClientService.getCart();
      if (res.success && res.data) {
        setCartItems(res.data.items);
        setCoupon(res.data.coupon);
        setSummary(res.data.summary);
      }
    } catch {
      // Quiet fail if error
    } finally {
      setIsLoading(false);
    }
  }, [isStudent]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  useEffect(() => {
    if (cartItems.length > 0) {
      setSelectedCourseIds((prev) => {
        const next = new Set<string>();
        cartItems.forEach((item) => {
          if (prev.size === 0 || prev.has(item.course.id)) {
            next.add(item.course.id);
          }
        });
        if (next.size === 0) {
          cartItems.forEach((item) => next.add(item.course.id));
        }
        return next;
      });
    } else {
      setSelectedCourseIds(new Set());
    }
  }, [cartItems]);

  const cartCourseIds = useMemo(() => {
    return new Set(cartItems.map((item) => item.course.id));
  }, [cartItems]);

  const isSelected = useCallback(
    (courseId: string) => selectedCourseIds.has(courseId),
    [selectedCourseIds]
  );

  const toggleSelectCourse = useCallback((courseId: string) => {
    setSelectedCourseIds((prev) => {
      const next = new Set(prev);
      if (next.has(courseId)) {
        next.delete(courseId);
      } else {
        next.add(courseId);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelectedCourseIds(new Set(cartItems.map((item) => item.course.id)));
  }, [cartItems]);

  const deselectAll = useCallback(() => {
    setSelectedCourseIds(new Set());
  }, []);

  const toggleSelectAll = useCallback(() => {
    if (selectedCourseIds.size === cartItems.length && cartItems.length > 0) {
      deselectAll();
    } else {
      selectAll();
    }
  }, [selectedCourseIds, cartItems, selectAll, deselectAll]);

  const isAllSelected = useMemo(() => {
    return cartItems.length > 0 && selectedCourseIds.size === cartItems.length;
  }, [cartItems, selectedCourseIds]);

  const selectedItems = useMemo(() => {
    return cartItems.filter((item) => selectedCourseIds.has(item.course.id));
  }, [cartItems, selectedCourseIds]);

  const selectedSummary = useMemo(() => {
    return calculateSelectedSummary(selectedItems, coupon);
  }, [selectedItems, coupon]);

  const isInCart = useCallback(
    (courseId: string) => {
      return cartCourseIds.has(courseId);
    },
    [cartCourseIds]
  );

  const addToCart = useCallback(
    async (courseId: string): Promise<boolean> => {
      if (!isAuthenticated) {
        toast.error("Please sign in to add courses to your cart");
        return false;
      }
      if (user?.role !== Role.STUDENT) {
        toast.error("Cart is only available for student accounts");
        return false;
      }

      try {
        const res = await cartClientService.addToCart(courseId);
        if (res.success) {
          toast.success("Added to Cart", {
            description: "Course added to your shopping cart.",
          });
          setSelectedCourseIds((prev) => new Set([...Array.from(prev), courseId]));
          await fetchCart();
          return true;
        }
      } catch (err: unknown) {
        const message =
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Failed to add to cart";
        toast.error("Cart Error", { description: message });
      }
      return false;
    },
    [isAuthenticated, user, fetchCart]
  );

  const removeFromCart = useCallback(
    async (courseId: string): Promise<boolean> => {
      if (!isStudent) return false;

      try {
        const res = await cartClientService.removeFromCart(courseId);
        if (res.success) {
          toast.success("Removed from Cart", {
            description: "Course removed from your shopping cart.",
          });
          setSelectedCourseIds((prev) => {
            const next = new Set(prev);
            next.delete(courseId);
            return next;
          });
          await fetchCart();
          return true;
        }
      } catch (err: unknown) {
        const message =
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Failed to remove from cart";
        toast.error("Cart Error", { description: message });
      }
      return false;
    },
    [isStudent, fetchCart]
  );

  const clearCart = useCallback(async (): Promise<boolean> => {
    if (!isStudent) return false;

    try {
      const res = await cartClientService.clearCart();
      if (res.success) {
        toast.success("Cart Cleared", {
          description: "All courses have been removed from your cart.",
        });
        setSelectedCourseIds(new Set());
        await fetchCart();
        return true;
      }
    } catch {
      toast.error("Cart Error", { description: "Failed to clear cart" });
    }
    return false;
  }, [isStudent, fetchCart]);

  const applyCoupon = useCallback(
    async (code: string): Promise<boolean> => {
      if (!isStudent) return false;

      if (!code || typeof code !== "string" || !code.trim()) {
        toast.error("Coupon Error", { description: "Please enter a valid coupon code" });
        return false;
      }

      const cleanCode = code.trim();

      try {
        const res = await cartClientService.applyCoupon(cleanCode);
        if (res.success) {
          toast.success("Coupon Applied!", {
            description: `Coupon "${cleanCode}" has been applied to your cart.`,
          });
          await fetchCart();
          return true;
        }
      } catch (err: unknown) {
        const message =
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Invalid or expired coupon code";
        toast.error("Coupon Error", { description: message });
      }
      return false;
    },
    [isStudent, fetchCart]
  );

  const removeCoupon = useCallback(async (): Promise<boolean> => {
    if (!isStudent) return false;

    try {
      const res = await cartClientService.removeCoupon();
      if (res.success) {
        toast.success("Coupon Removed", {
          description: "Applied coupon removed from your cart.",
        });
        await fetchCart();
        return true;
      }
    } catch {
      toast.error("Coupon Error", { description: "Failed to remove coupon" });
    }
    return false;
  }, [isStudent, fetchCart]);

  const moveFromWishlistToCart = useCallback(
    async (courseId: string): Promise<boolean> => {
      const added = await addToCart(courseId);
      if (added) {
        await removeFromWishlist(courseId);
        return true;
      }
      return false;
    },
    [addToCart, removeFromWishlist]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCourseIds,
        count: cartItems.length,
        coupon,
        summary,
        selectedCourseIds,
        isSelected,
        toggleSelectCourse,
        selectAll,
        deselectAll,
        toggleSelectAll,
        isAllSelected,
        selectedCount: selectedItems.length,
        selectedItems,
        selectedSummary,
        isLoading,
        isInCart,
        addToCart,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        moveFromWishlistToCart,
        refreshCart: fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
