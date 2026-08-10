import React from "react";
import { Loader2 } from "lucide-react";

export interface LoadingSpinnerProps extends React.SVGProps<SVGSVGElement> {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingSpinner({
  size = "md",
  className = "",
  ...props
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-8 h-8",
  };

  return (
    <Loader2
      className={`animate-spin text-current ${sizeClasses[size]} ${className}`}
      {...props}
    />
  );
}
