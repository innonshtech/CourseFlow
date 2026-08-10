"use client";

import React from "react";
import { CategoryForm } from "@/components/category/CategoryForm";
import { Category } from "@/types/category";
import { CreateCategorySchemaInput } from "@/validators/category";

interface CategoryModalProps {
  open: boolean;
  category: Category | null;
  isLoading?: boolean;
  serverError?: string | null;
  onClose: () => void;
  onSubmit: (data: CreateCategorySchemaInput) => Promise<void>;
}

/**
 * Modal wrapper for the CategoryForm (create & edit).
 */
export const CategoryModal: React.FC<CategoryModalProps> = ({
  open,
  category,
  isLoading = false,
  onClose,
  onSubmit,
}) => {
  return (
    <CategoryForm
      isOpen={open}
      initialData={category}
      onSubmit={onSubmit}
      onClose={onClose}
      isSubmitting={isLoading}
    />
  );
};
