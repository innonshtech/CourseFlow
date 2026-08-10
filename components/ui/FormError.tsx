import React from "react";
import { AlertCircle } from "lucide-react";

export interface FormErrorProps {
  message?: string | null;
  className?: string;
  id?: string;
}

export function FormError({ message, className = "", id }: FormErrorProps) {
  if (!message) return null;

  return (
    <div
      id={id}
      role="alert"
      className={`flex items-center gap-1.5 text-xs font-semibold text-red-600 mt-1.5 ${className}`}
    >
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
