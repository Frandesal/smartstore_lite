"use client";

import { useFormStatus } from "react-dom";
import { createProductAction } from "@/actions/inventory";
import { useRef, useState } from "react";

interface CategoryOption {
  name: string;
  icon: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full py-5 rounded-2xl text-white font-headline text-lg font-black tracking-[0.05em] uppercase shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
        pending ? "bg-surface-variant text-on-surface-variant" : "bg-primary shadow-primary/30 hover:bg-primary/90 hover:scale-[0.98]"
      }`}
    >
      {pending
        ? <><span className="material-symbols-outlined animate-spin">progress_activity</span> Creating...</>
        : <><span className="material-symbols-outlined">add_box</span> Create Product</>
      }
    </button>
  );
}

export function ProductForm({ categories }: { categories: CategoryOption[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");

  const handleSubmit = async (formData: FormData) => {
    setError(null);
    setSuccess(false);

    // Client-side validation
    const name = (formData.get("name") as string)?.trim();
    const priceVal = parseFloat(formData.get("price") as string);
    const stockVal = parseInt(formData.get("stockLevel") as string, 10);

    if (!name || name.length < 1) { setError("Product name is required."); return; }
    if (isNaN(priceVal) || priceVal < 0) { setError("Please enter a valid price."); return; }
    if (isNaN(stockVal) || stockVal < 0) { setError("Stock level must be 0 or more."); return; }

    const result = await createProductAction(formData);
    if (result.success) {
      setSuccess(true);
      setPrice(""); setStock("0");
      formRef.current?.reset();
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError(result.error ?? "Failed to create product.");
    }
  };

  return (
    <form ref={formRef} action={handleSubmit} className="flex flex-col gap-5 w-full animate-in fade-in zoom-in-95 duration-500 delay-100">

      {/* Product Name */}
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-xs font-bold tracking-widest uppercase text-on-surface-variant ml-1">Product Name *</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">edit</span>
          <input
            id="name" name="name" required minLength={1} maxLength={128}
            placeholder="e.g. Signature Iced Latte"
            className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium placeholder:text-on-surface-variant/40"
          />
        </div>
      </div>

      {/* Price + Stock row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="price" className="text-xs font-bold tracking-widest uppercase text-on-surface-variant ml-1">Price (₱) *</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-lg">payments</span>
            <input
              id="price" name="price" type="number" step="0.01" min="0" required
              value={price} onChange={e => setPrice(e.target.value)}
              placeholder="0.00"
              className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-headline font-black placeholder:text-on-surface-variant/40"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="stockLevel" className="text-xs font-bold tracking-widest uppercase text-on-surface-variant ml-1">Stock *</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-lg">inventory_2</span>
            <input
              id="stockLevel" name="stockLevel" type="number" min="0" step="1" required
              value={stock} onChange={e => setStock(e.target.value)}
              className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-headline font-black placeholder:text-on-surface-variant/40"
            />
          </div>
        </div>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-2">
        <label htmlFor="category" className="text-xs font-bold tracking-widest uppercase text-on-surface-variant ml-1">Category *</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none z-10">category</span>
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none z-10">expand_more</span>
          <select
            id="category" name="category"
            className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-12 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium appearance-none cursor-pointer"
            defaultValue={categories[0]?.name ?? ""}
          >
            {categories.length === 0 ? (
              <option value="" disabled>No categories — add in Settings</option>
            ) : (
              categories.map(cat => (
                <option key={cat.name} value={cat.name}>{cat.name}</option>
              ))
            )}
          </select>
        </div>
        {categories.length === 0 && (
          <p className="text-xs font-bold text-error ml-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">warning</span>
            Go to Settings → Categories to add categories first.
          </p>
        )}
      </div>

      {/* Image URL (optional) */}
      <div className="flex flex-col gap-2">
        <label htmlFor="imageUrl" className="text-xs font-bold tracking-widest uppercase text-on-surface-variant ml-1">Image URL (Optional)</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">image</span>
          <input
            id="imageUrl" name="imageUrl"
            placeholder="https://example.com/photo.jpg"
            className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium placeholder:text-on-surface-variant/40"
          />
        </div>
      </div>

      {/* Feedback */}
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-error/10 text-error text-sm font-semibold border border-error/20 animate-in fade-in duration-200">
          <span className="material-symbols-outlined text-base">error</span> {error}
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10 text-primary text-sm font-semibold border border-primary/20 animate-in fade-in duration-200">
          <span className="material-symbols-outlined text-base">check_circle</span> Product created successfully!
        </div>
      )}

      <SubmitButton />
    </form>
  );
}
