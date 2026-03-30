"use client";

import { useState, useRef, useTransition } from "react";
import { createCategoryAction, deleteCategoryAction, renameCategoryAction } from "@/actions/settings";
import { ConfirmModal } from "@/components/ui/ConfirmModal";

const ICON_OPTIONS = [
  { label: "General",     value: "category" },
  { label: "Drinks",      value: "local_cafe" },
  { label: "Food",        value: "bakery_dining" },
  { label: "Merch",       value: "storefront" },
  { label: "Electronics", value: "devices" },
  { label: "Clothing",    value: "checkroom" },
  { label: "Health",      value: "health_and_safety" },
  { label: "Produce",     value: "nutrition" },
  { label: "Snacks",      value: "cookie" },
  { label: "Frozen",      value: "ac_unit" },
  { label: "Beauty",      value: "face" },
  { label: "Sports",      value: "fitness_center" },
];

interface Category {
  id: string;
  name: string;
  icon: string;
  sortOrder: number;
}

function CategoryRow({ cat, onError }: { cat: Category; onError: (msg: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(cat.name);
  const [isPending, startTransition] = useTransition();
  const [showConfirm, setShowConfirm] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const startEdit = () => {
    setEditing(true);
    setEditName(cat.name);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const cancelEdit = () => {
    setEditing(false);
    setEditName(cat.name);
  };

  const handleRename = () => {
    if (!editName.trim() || editName.trim() === cat.name) { cancelEdit(); return; }
    startTransition(async () => {
      const result = await renameCategoryAction(cat.id, editName);
      if (result.success) {
        setEditing(false);
      } else {
        onError(result.error ?? "Failed to rename.");
        setEditing(false);
      }
    });
  };

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const executeDelete = () => {
    setShowConfirm(false);
    startTransition(async () => {
      const result = await deleteCategoryAction(cat.id);
      if (!result.success) {
        onError(result.error ?? "Failed to delete.");
      }
    });
  };

  return (
    <div className={`flex items-center justify-between p-4 rounded-2xl bg-surface-container-high border border-outline-variant/10 transition-all ${isPending ? "opacity-60" : ""}`}>
      {/* Icon + Name */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <span className="material-symbols-outlined text-primary text-sm">{cat.icon}</span>
        </div>

        {editing ? (
          <input
            ref={inputRef}
            value={editName}
            onChange={e => setEditName(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") handleRename(); if (e.key === "Escape") cancelEdit(); }}
            maxLength={32}
            className="flex-1 bg-surface-container-highest rounded-xl px-3 py-1.5 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 border border-primary/30"
          />
        ) : (
          <span className="font-bold text-on-surface text-sm truncate">{cat.name}</span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1.5 flex-shrink-0 ml-3">
        {editing ? (
          <>
            <button
              onClick={handleRename}
              disabled={isPending}
              className="h-8 px-3 rounded-xl bg-primary/10 text-primary text-xs font-black hover:bg-primary hover:text-on-primary transition-all cursor-pointer flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">check</span> Save
            </button>
            <button
              onClick={cancelEdit}
              className="h-8 px-3 rounded-xl bg-surface-container-highest text-on-surface-variant text-xs font-black hover:bg-outline-variant/20 transition-all cursor-pointer"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={startEdit}
              disabled={isPending}
              title="Rename category"
              className="w-8 h-8 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">edit</span>
            </button>
            <button
              onClick={handleDeleteClick}
              disabled={isPending}
              title="Delete category"
              className="w-8 h-8 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-error/10 hover:text-error transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">delete</span>
            </button>
          </>
        )}
      </div>

      <ConfirmModal 
        isOpen={showConfirm}
        title="Delete Category"
        message={`Are you sure you want to delete "${cat.name}"?\n\nCategories that still have active products cannot be deleted.`}
        confirmText="Delete"
        isDanger={true}
        onCancel={() => setShowConfirm(false)}
        onConfirm={executeDelete}
      />
    </div>
  );
}

export function CategoryManager({ categories }: { categories: Category[] }) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [selectedIcon, setSelectedIcon] = useState("category");
  const [name, setName] = useState("");
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const showError = (msg: string) => {
    setError(msg);
    setTimeout(() => setError(null), 5000);
  };

  const handleCreate = (formData: FormData) => {
    setError(null); setSuccess(null);
    if (!name.trim()) { setError("Category name is required."); return; }
    if (name.trim().length > 32) { setError("Name must be 32 chars or fewer."); return; }

    startTransition(async () => {
      const result = await createCategoryAction(formData);
      if (result.success) {
        setSuccess("Category created!");
        setName(""); setSelectedIcon("category");
        formRef.current?.reset();
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(result.error ?? "Failed to create.");
      }
    });
  };

  return (
    <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-outline-variant/10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <span className="material-symbols-outlined text-primary">category</span>
        </div>
        <div>
          <h3 className="font-headline font-black text-lg text-on-surface">Product Categories</h3>
          <p className="text-xs font-medium text-on-surface-variant">
            Manage categories available in the POS and inventory. Renaming updates all products automatically.
          </p>
        </div>
      </div>

      {/* Global feedback */}
      {error && (
        <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-error/10 text-error text-sm font-semibold border border-error/20 animate-in fade-in duration-200">
          <span className="material-symbols-outlined text-base">error</span> {error}
        </div>
      )}
      {success && (
        <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-primary/10 text-primary text-sm font-semibold border border-primary/20 animate-in fade-in duration-200">
          <span className="material-symbols-outlined text-base">check_circle</span> {success}
        </div>
      )}

      {/* Existing categories list */}
      <div className="mb-8">
        <p className="text-xs font-black uppercase tracking-widest text-outline-variant mb-3">
          {categories.length} {categories.length === 1 ? "Category" : "Categories"} — Click ✏️ to rename, 🗑️ to delete
        </p>
        {categories.length === 0 ? (
          <div className="p-6 rounded-2xl bg-surface-container-high border border-dashed border-outline-variant/20 text-center">
            <span className="material-symbols-outlined text-3xl text-outline-variant mb-2 block">category</span>
            <p className="text-sm font-medium text-on-surface-variant">No categories yet. Add one below.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {categories.map(cat => (
              <CategoryRow key={cat.id} cat={cat} onError={showError} />
            ))}
          </div>
        )}
      </div>

      {/* Add new category */}
      <div className="border-t border-outline-variant/10 pt-6">
        <p className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-4">Add New Category</p>
        <form ref={formRef} action={handleCreate} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="catName" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Name</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-lg">edit</span>
              <input
                id="catName" name="name" required maxLength={32}
                value={name} onChange={e => setName(e.target.value)}
                placeholder="e.g. Beverages"
                className="w-full bg-surface-container-highest rounded-2xl py-3.5 pl-12 pr-16 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all border border-transparent focus:border-primary/30"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-outline-variant">{name.length}/32</span>
            </div>
          </div>

          {/* Icon picker */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Icon</label>
            <input type="hidden" name="icon" value={selectedIcon} />
            <div className="grid grid-cols-6 gap-2">
              {ICON_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedIcon(opt.value)}
                  title={opt.label}
                  className={`p-3 rounded-xl flex flex-col items-center gap-1 border transition-all cursor-pointer ${
                    selectedIcon === opt.value
                      ? "bg-primary/15 border-primary/40 text-primary"
                      : "bg-surface-container-high border-transparent text-on-surface-variant hover:border-outline-variant/20"
                  }`}
                >
                  <span className="material-symbols-outlined text-base">{opt.value}</span>
                  <span className="text-[8px] font-bold uppercase tracking-wide truncate w-full text-center">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending || !name.trim()}
            className={`w-full py-3.5 rounded-2xl font-headline font-black tracking-wide text-sm uppercase flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isPending || !name.trim()
                ? "bg-surface-container-high text-on-surface-variant cursor-not-allowed"
                : "bg-primary/10 text-primary hover:bg-primary hover:text-on-primary"
            }`}
          >
            <span className="material-symbols-outlined text-lg">add_circle</span>
            {isPending ? "Creating..." : "Add Category"}
          </button>
        </form>
      </div>
    </div>
  );
}
