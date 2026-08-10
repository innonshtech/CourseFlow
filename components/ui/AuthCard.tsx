import React from "react";
import { Card, CardProps } from "./Card";

export interface AuthCardProps extends CardProps {
  children: React.ReactNode;
}

export function AuthCard({ children, className = "", ...props }: AuthCardProps) {
  return (
    <Card
      className={`w-full max-w-md bg-white border-slate-200/80 ${className}`}
      {...props}
    >
      {children}
    </Card>
  );
}
