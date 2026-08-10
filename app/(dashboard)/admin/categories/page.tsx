"use client";

import React, { useState } from "react";
import { Plus, Tag, RefreshCw } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { CategorySearch } from "@/components/category/CategorySearch";
import { CategoryFilters } from "@/components/category/CategoryFilters";
import { CategoryTable } from "@/components/category/CategoryTable";
import { CategoryForm } from "@/components/category/CategoryForm";
import { ConfirmModal } from "@/components/category/ConfirmModal";
import { Pagination } from "@/components/category/Pagination";
import { Category } from "@/types/category";
import { CreateCategorySchemaInput } from "@/validators/category";

export default function AdminCategoriesPage() {
  const {
    categories,
    total,
    page,
    totalPages,
    limit,
    isLoading,
    filters,
    updateFilters,
    setPage,
    createCategory,
    updateCategory,
    deleteCategory,
    restoreCategory,
    refetch,
  } = useCategories();

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);

  // Deactivate modal state
  const [deactivatingCategory, setDeactivatingCategory] = useState<Category | null>(null);
  const [isDeactivating, setIsDeactivating] = useState(false);

  // Restore modal state
  const [restoringCategory, setRestoringCategory] = useState<Category | null>(null);
  const [isRestoring, setIsRestoring] = useState(false);

  // Form Handlers
  const handleOpenCreate = () => {
    setEditingCategory(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (category: Category) => {
    setEditingCategory(category);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (values: CreateCategorySchemaInput) => {
    setIsSubmittingForm(true);
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, values);
      } else {
        await createCategory(values);
      }
      setIsFormOpen(false);
      setEditingCategory(null);
    } catch {
      // Error handling is managed inside hook toasts
    } finally {
      setIsSubmittingForm(false);
    }
  };

  // Delete Handler
  const handleConfirmDelete = async () => {
    if (!deactivatingCategory) return;
    setIsDeactivating(true);
    try {
      await deleteCategory(deactivatingCategory.id, deactivatingCategory.name);
      setDeactivatingCategory(null);
    } catch {
      // Handled in hook
    } finally {
      setIsDeactivating(false);
    }
  };

  // Restore Handler
  const handleConfirmRestore = async () => {
    if (!restoringCategory) return;
    setIsRestoring(true);
    try {
      await restoreCategory(restoringCategory.id, restoringCategory.name);
      setRestoringCategory(null);
    } catch {
      // Handled in hook
    } finally {
      setIsRestoring(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Tag className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Category Management
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Create, organize, and manage course categories across your platform.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isLoading}
            aria-label="Refresh list"
            className="h-10 w-10 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="h-10 px-4 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
        {/* Search + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CategorySearch
            value={filters.search || ""}
            onChange={(search) => updateFilters({ search })}
          />
          <CategoryFilters
            status={filters.status}
            sort={filters.sort}
            onStatusChange={(status) => updateFilters({ status })}
            onSortChange={(sort) => updateFilters({ sort })}
          />
        </div>

        {/* Table */}
        <CategoryTable
          categories={categories}
          isLoading={isLoading}
          onEdit={handleOpenEdit}
          onDelete={(category) => setDeactivatingCategory(category)}
          onRestore={(category) => setRestoringCategory(category)}
        />

        {/* Pagination */}
        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={limit}
          onPageChange={setPage}
        />
      </div>

      {/* Create / Edit Form Modal */}
      <CategoryForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCategory(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingCategory}
        isSubmitting={isSubmittingForm}
      />

      {/* Soft Delete Modal */}
      <ConfirmModal
        isOpen={!!deactivatingCategory}
        onClose={() => setDeactivatingCategory(null)}
        onConfirm={handleConfirmDelete}
        isLoading={isDeactivating}
        variant="danger"
        title="Deactivate Category?"
        description={`Are you sure you want to deactivate "${deactivatingCategory?.name}"? Deactivated categories will be hidden from public listings.`}
        confirmLabel="Deactivate Category"
      />

      {/* Restore Modal */}
      <ConfirmModal
        isOpen={!!restoringCategory}
        onClose={() => setRestoringCategory(null)}
        onConfirm={handleConfirmRestore}
        isLoading={isRestoring}
        variant="restore"
        title="Restore Category?"
        description={`Are you sure you want to restore "${restoringCategory?.name}"? It will become active and visible to creators and students.`}
        confirmLabel="Restore Category"
      />
    </div>
  );
}
