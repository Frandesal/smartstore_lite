"use client";

import { Product } from "@/generated/prisma";
import { useTransition } from "react";
import { toggleProductStatus } from "@/actions/inventory";

export function CatalogLedger({ products }: { products: Product[] }) {
  const activeCount = products.filter((p) => p.isActive).length;

  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Top Ledger KPI */}
      <div className="mb-10 p-8 rounded-[2rem] primary-gradient shadow-sm flex flex-col relative overflow-hidden group">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full group-hover:scale-[2] transition-transform duration-1000 blur-3xl pointer-events-none" />
        <span className="text-sm font-bold uppercase tracking-widest text-white/80 mb-4 flex items-center gap-2">
           <span className="material-symbols-outlined text-white/50">inventory</span> Live POS Catalog
        </span>
        <div className="flex items-end gap-3">
          <span className="font-headline text-5xl font-black text-white">{activeCount}</span>
          <span className="text-lg font-bold text-white/70 mb-1">Active Items</span>
        </div>
      </div>

      <div className="flex justify-between items-end mb-6">
        <h3 className="font-headline text-2xl font-black text-on-surface">Complete Database</h3>
        <span className="text-sm font-bold tracking-widest uppercase text-outline-variant">{products.length} Total Registered</span>
      </div>
      
      {products.length === 0 ? (
         <div className="p-10 rounded-3xl bg-surface-container-lowest border-dashed border-2 border-outline-variant/20 flex flex-col items-center justify-center text-center opacity-60">
            <span className="material-symbols-outlined text-5xl mb-4">search_off</span>
            <p className="text-base font-medium">No products registered in the database yet.</p>
         </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(product => (
            <ProductRow key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Individual row component to handle local transitional state securely
function ProductRow({ product }: { product: Product }) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      await toggleProductStatus(product.id, product.isActive);
    });
  };

  return (
    <div className={`p-5 rounded-2xl bg-surface-container-lowest shadow-sm transition-all flex items-center justify-between border ${product.isActive ? 'border-transparent hover:border-outline-variant/10' : 'border-error/20 opacity-70 grayscale-[0.5]'}`}>
       
       <div className="flex items-center gap-4 min-w-0">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${product.isActive ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
            <span className="material-symbols-outlined text-[24px]">
              {product.category === 'Drinks' ? 'local_cafe' : product.category === 'Food' ? 'bakery_dining' : 'qr_code_2'}
            </span>
          </div>
          
          <div className="min-w-0 flex flex-col">
             <h4 className="font-bold text-on-surface text-base truncate pr-2">{product.name}</h4>
             <span className="font-headline font-black text-sm text-on-surface-variant">₱{(product.price).toFixed(2)}</span>
          </div>
       </div>

       {/* Native Toggle Component Logic via interactive pill button */}
       <button 
         onClick={handleToggle}
         disabled={isPending}
         className={`relative shrink-0 flex items-center cursor-pointer justify-center w-[85px] py-1.5 rounded-full border transition-all duration-300 font-bold text-[10px] tracking-widest uppercase ${
            isPending ? "opacity-50 cursor-wait bg-surface-variant" :
            product.isActive 
              ? "bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-on-primary" 
              : "bg-surface text-on-surface-variant border-outline-variant hover:bg-on-surface hover:text-surface"
         }`}
       >
         {isPending ? "WAIT..." : product.isActive ? "ACTIVE" : "HIDDEN"}
       </button>
    </div>
  );
}
