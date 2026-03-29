"use client";

import { useState, useMemo, useTransition } from "react";
import { Product } from "@/generated/prisma";
import { ProductCard } from "./ProductCard";

interface FilteredProductGridProps {
  products: Product[];
}

export function FilteredProductGrid({ products }: FilteredProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [, startTransition] = useTransition();

  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category))).sort();
    return ["All", ...cats];
  }, [products]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const grouped = useMemo(() => {
    return filtered.reduce((acc, product) => {
      acc[product.category] = acc[product.category] || [];
      acc[product.category].push(product);
      return acc;
    }, {} as Record<string, Product[]>);
  }, [filtered]);

  const handleCategory = (cat: string) => {
    startTransition(() => setSelectedCategory(cat));
  };

  // Count per category for badges
  const countMap = useMemo(() => {
    const map: Record<string, number> = { All: products.length };
    for (const p of products) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [products]);

  return (
    <div>
      {/* Category Filter Bar */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 ${
              selectedCategory === cat
                ? "bg-primary text-on-primary shadow-md shadow-primary/25 scale-105"
                : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high border border-outline-variant/10"
            }`}
          >
            {cat}
            <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
              selectedCategory === cat ? "bg-white/20 text-white" : "bg-surface-container-high text-outline-variant"
            }`}>
              {countMap[cat] ?? 0}
            </span>
          </button>
        ))}
      </div>

      {/* Filtered Product Grid */}
      {Object.keys(grouped).length === 0 ? (
        <div className="mt-12 p-6 rounded-2xl bg-surface-container-high border-dashed border-2 border-outline-variant/20 flex flex-col items-center justify-center text-center opacity-60 h-64">
          <span className="material-symbols-outlined text-5xl mb-3">inventory_2</span>
          <p className="text-sm font-medium">No active products in this category.</p>
        </div>
      ) : (
        <div className="space-y-12 pb-12 animate-in fade-in duration-300">
          {Object.entries(grouped).map(([category, items]) => (
            <section key={category}>
              <h3 className="font-label text-sm uppercase tracking-[0.05em] font-bold text-outline-variant mb-6 px-1 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary/40 rounded-full inline-block" />
                {category}
                <span className="text-xs font-bold text-outline-variant/60">({items.length})</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
