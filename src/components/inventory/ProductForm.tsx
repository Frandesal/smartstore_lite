"use client";

import { useFormStatus } from "react-dom";
import { createProductAction } from "@/actions/inventory";
import { useRef } from "react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full py-5 rounded-2xl text-white font-headline text-lg font-black tracking-[0.05em] uppercase shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${pending ? "bg-surface-variant text-on-surface-variant" : "bg-primary shadow-primary/30 hover:bg-primary/90 hover:scale-[0.98]"}`}
    >
      {pending ? "Creating..." : "Create Product"}
      {!pending && <span className="material-symbols-outlined">add_box</span>}
    </button>
  );
}

export function ProductForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (formData: FormData) => {
    const result = await createProductAction(formData);
    if (result.success) {
      formRef.current?.reset();
    } else {
      alert("Error: " + result.error);
    }
  };

  return (
    <form ref={formRef} action={handleSubmit} className="flex flex-col gap-6 w-full animate-in fade-in zoom-in-95 duration-500 delay-100">

      {/* Product Name */}
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-bold tracking-widest uppercase text-on-surface-variant ml-1">Product Name</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">edit</span>
          <input
            id="name" name="name" required
            placeholder="e.g. Signature Iced Latte"
            className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium placeholder:text-on-surface-variant/40"
          />
        </div>
      </div>

      {/* Price */}
      <div className="flex flex-col gap-2">
        <label htmlFor="price" className="text-sm font-bold tracking-widest uppercase text-on-surface-variant ml-1">Retail Price (₱)</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">payments</span>
          <input
            id="price" name="price" type="number" step="0.01" min="0" required
            placeholder="0.00"
            className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-headline font-black placeholder:text-on-surface-variant/40"
          />
        </div>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-2">
        <label htmlFor="category" className="text-sm font-bold tracking-widest uppercase text-on-surface-variant ml-1">Category Group</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none z-10">category</span>
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none z-10">expand_more</span>
          <select
            id="category" name="category" defaultValue="Drinks"
            className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-12 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium appearance-none cursor-pointer"
          >
            <option value="Drinks">Drinks</option>
            <option value="Food">Food &amp; Pastries</option>
            <option value="Merch">Merchandise</option>
            <option value="Other">Other Retail</option>
          </select>
        </div>
      </div>

      {/* Stock Level */}
      <div className="flex flex-col gap-2">
        <label htmlFor="stockLevel" className="text-sm font-bold tracking-widest uppercase text-on-surface-variant ml-1">
          Initial Stock Level
        </label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">inventory_2</span>
          <input
            id="stockLevel" name="stockLevel" type="number" min="0" step="1"
            placeholder="0"
            defaultValue={0}
            className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-headline font-black placeholder:text-on-surface-variant/40"
          />
        </div>
        <p className="text-xs font-medium text-outline-variant ml-1">
          You can adjust stock levels anytime from the catalog below.
        </p>
      </div>

      {/* Image URL (optional) */}
      <div className="flex flex-col gap-2">
        <label htmlFor="imageUrl" className="text-sm font-bold tracking-widest uppercase text-on-surface-variant ml-1">Image URL (Optional)</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">image</span>
          <input
            id="imageUrl" name="imageUrl"
            placeholder="https://..."
            className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium placeholder:text-on-surface-variant/40"
          />
        </div>
      </div>

      <SubmitButton />
    </form>
  );
}
