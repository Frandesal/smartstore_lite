"use client";

import { Product } from "@/generated/prisma";
import { useState, useTransition } from "react";
import { toggleProductStatus, adjustStockAction, deleteProductAction } from "@/actions/inventory";
import { ConfirmModal } from "@/components/ui/ConfirmModal";

function getStockBadge(stock: number) {
  if (stock === 0) return { label: "OUT OF STOCK", cls: "bg-error/10 text-error border-error/20" };
  if (stock <= 5)  return { label: `CRITICAL · ${stock}`, cls: "bg-error/10 text-error border-error/20" };
  if (stock <= 15) return { label: `LOW · ${stock}`, cls: "bg-[rgb(246,190,79)]/20 text-[rgb(170,120,0)] border-[rgb(246,190,79)]/40" };
  return { label: `IN STOCK · ${stock}`, cls: "bg-primary/10 text-primary border-primary/20" };
}

export function CatalogLedger({ products }: { products: Product[] }) {
  const activeCount = products.filter((p) => p.isActive).length;
  const lowStockCount = products.filter((p) => p.isActive && p.stockLevel <= 15).length;
  const outOfStockCount = products.filter((p) => p.isActive && p.stockLevel === 0).length;

  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Top KPI Banner */}
      <div className="mb-8 grid grid-cols-3 gap-4">
        <div className="p-6 rounded-[2rem] primary-gradient shadow-sm flex flex-col relative overflow-hidden group col-span-1">
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full group-hover:scale-[2] transition-transform duration-1000 blur-3xl pointer-events-none" />
          <span className="text-sm font-bold uppercase tracking-widest text-white/80 mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-white/50">inventory</span> Active
          </span>
          <span className="font-headline text-5xl font-black text-white">{activeCount}</span>
        </div>
        <div className="p-6 rounded-[2rem] bg-surface-container-lowest shadow-sm flex flex-col">
          <span className="text-sm font-bold uppercase tracking-widest text-[rgb(170,120,0)] mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined" style={{ color: "rgb(246,190,79)" }}>warning</span> Low Stock
          </span>
          <span className="font-headline text-5xl font-black text-on-surface">{lowStockCount}</span>
        </div>
        <div className="p-6 rounded-[2rem] bg-surface-container-lowest shadow-sm flex flex-col">
          <span className="text-sm font-bold uppercase tracking-widest text-error mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-error/60">remove_shopping_cart</span> Out of Stock
          </span>
          <span className="font-headline text-5xl font-black text-on-surface">{outOfStockCount}</span>
        </div>
      </div>

      <div className="flex justify-between items-end mb-6">
        <h3 className="font-headline text-2xl font-black text-on-surface">Product Catalog</h3>
        <span className="text-sm font-bold tracking-widest uppercase text-outline-variant">{products.length} Total Registered</span>
      </div>

      {products.length === 0 ? (
        <div className="p-10 rounded-3xl bg-surface-container-lowest border-dashed border-2 border-outline-variant/20 flex flex-col items-center justify-center text-center opacity-60">
          <span className="material-symbols-outlined text-5xl mb-4">search_off</span>
          <p className="text-base font-medium">No products registered yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {products.map(product => (
            <ProductRow key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProductRow({ product }: { product: Product }) {
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const badge = getStockBadge(product.stockLevel);

  const showToast = (type: "success" | "error", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const handleToggle = () => startTransition(async () => {
    await toggleProductStatus(product.id, product.isActive);
  });

  const handleAdjust = (delta: number) => startTransition(async () => {
    await adjustStockAction(product.id, delta);
  });

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const executeDelete = () => {
    setShowConfirm(false);
    startTransition(async () => {
      const result = await deleteProductAction(product.id);
      if (result.success) {
        showToast("success", result.message ?? "Done.");
      } else {
        showToast("error", result.error ?? "Failed.");
      }
    });
  };

  return (
    <div className={`rounded-2xl bg-surface-container-lowest shadow-sm transition-all border ${product.isActive ? "border-transparent" : "border-error/10 opacity-60 grayscale-[0.4]"}`}>
      <div className="flex items-center gap-4 p-4">
        {/* Icon */}
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${product.isActive ? "bg-primary/10 text-primary" : "bg-surface-container-high text-on-surface-variant"}`}>
          <span className="material-symbols-outlined">
            {product.category === "Drinks" ? "local_cafe" : product.category === "Food" ? "bakery_dining" : "qr_code_2"}
          </span>
        </div>

        {/* Name + Category + Price */}
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-on-surface text-sm truncate">{product.name}</h4>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-outline-variant font-medium">{product.category}</span>
            <span className="text-outline-variant/40">·</span>
            <span className="font-headline font-black text-sm text-primary">₱{product.price.toFixed(2)}</span>
          </div>
        </div>

        {/* Stock Badge */}
        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border flex-shrink-0 ${badge.cls}`}>
          {badge.label}
        </span>

        {/* Stock Adjust Controls */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => handleAdjust(-1)}
            disabled={isPending || product.stockLevel === 0}
            className="w-7 h-7 rounded-lg bg-surface-container-high text-on-surface-variant hover:bg-error/10 hover:text-error transition-colors flex items-center justify-center disabled:opacity-30 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">remove</span>
          </button>
          <span className="w-8 text-center font-headline font-bold text-sm text-on-surface">{product.stockLevel}</span>
          <button
            onClick={() => handleAdjust(1)}
            disabled={isPending}
            className="w-7 h-7 rounded-lg bg-surface-container-high text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">add</span>
          </button>
        </div>

        {/* Active Toggle */}
        <button
          onClick={handleToggle}
          disabled={isPending}
          className={`flex-shrink-0 px-3 py-1.5 rounded-full border text-[10px] font-black tracking-widest uppercase transition-all cursor-pointer ${
            isPending ? "opacity-50" :
            product.isActive
              ? "bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-on-primary"
              : "bg-surface text-on-surface-variant border-outline-variant hover:bg-on-surface hover:text-surface"
          }`}
        >
          {isPending ? "..." : product.isActive ? "ACTIVE" : "HIDDEN"}
        </button>

        {/* Delete Button — always visible */}
        <button
          onClick={handleDeleteClick}
          disabled={isPending}
          title="Remove product"
          className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-error/10 hover:text-error transition-all cursor-pointer disabled:opacity-30"
        >
          <span className="material-symbols-outlined text-base">delete</span>
        </button>
      </div>

      <ConfirmModal 
        isOpen={showConfirm}
        title="Remove Product"
        message={`Delete "${product.name}"?\n\nIf this product has order history, it will be deactivated (hidden) instead of permanently deleted to preserve your records.`}
        confirmText="Remove"
        isDanger={true}
        onCancel={() => setShowConfirm(false)}
        onConfirm={executeDelete}
      />

      {/* Toast feedback */}
      {toast && (
        <div className={`mx-4 mb-3 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200 ${
          toast.type === "success" ? "bg-primary/10 text-primary" : "bg-error/10 text-error"
        }`}>
          <span className="material-symbols-outlined text-sm">
            {toast.type === "success" ? "check_circle" : "error"}
          </span>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
