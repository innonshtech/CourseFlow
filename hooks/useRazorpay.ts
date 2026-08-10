"use client";

import { useState, useEffect } from "react";

export function useRazorpay() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if ((window as unknown as { Razorpay?: unknown }).Razorpay) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setIsLoaded(true);
    script.onerror = () => setIsLoaded(false);

    document.body.appendChild(script);

    return () => {
      // Keep script in document body for reuse
    };
  }, []);

  return isLoaded;
}
