import React from "react";
import { LoadingSpinner } from "./LoadingSpinner";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      disabled,
      className = "",
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-150 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98] select-none";

    const variantStyles = {
      primary:
        "bg-blue-600 hover:bg-blue-700 text-white shadow-xs focus-visible:ring-blue-500 font-semibold",
      secondary:
        "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-2xs focus-visible:ring-blue-500 font-semibold",
      outline:
        "border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 focus-visible:ring-blue-500 font-semibold",
      ghost:
        "bg-transparent hover:bg-slate-100 text-slate-700 focus-visible:ring-blue-500 font-medium",
      danger:
        "bg-red-600 hover:bg-red-700 text-white shadow-xs focus-visible:ring-red-500 font-semibold",
      success:
        "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs focus-visible:ring-emerald-500 font-semibold",
    };

    const sizeStyles = {
      sm: "h-9 px-3.5 text-sm gap-1.5",
      md: "h-11 px-5 text-base gap-2",
      lg: "h-12 px-6 text-base gap-2.5",
    };

    const widthStyle = fullWidth ? "w-full" : "";

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyle} ${className}`}
        {...props}
      >
        {isLoading && <LoadingSpinner size={size === "lg" ? "md" : "sm"} />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
