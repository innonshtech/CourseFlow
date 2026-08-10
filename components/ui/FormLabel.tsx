import React from "react";

export interface FormLabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  required?: boolean;
  htmlFor?: string;
  className?: string;
}

export function FormLabel({
  children,
  required,
  htmlFor,
  className = "",
  ...props
}: FormLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-sm font-semibold text-slate-900 ${className}`}
      {...props}
    >
      {children}
      {required && <span className="ml-1 text-red-500 font-bold">*</span>}
    </label>
  );
}
