import { Suspense } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { CartPanel } from "@/components/pos/CartPanel";
import { ProductGrid } from "@/components/pos/ProductGrid";

function ProductGridSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {[1, 2].map((s) => (
        <section key={s}>
          <div className="h-6 w-32 bg-surface-container-high rounded-full mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl bg-surface-container-highest" />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function POSPage() {
  return (
    <>
      <Sidebar />

      {/* TopNavBar */}
      <header className="fixed top-0 left-24 right-0 flex justify-between items-center px-8 z-30 h-20 bg-surface/95 backdrop-blur font-headline font-semibold">
        <div className="flex items-center gap-8 w-2/3">
          <h1 className="text-xl font-black text-on-surface tracking-tight truncate">Concierge POS</h1>
          <div className="relative w-full max-w-md hidden sm:block">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input 
              className="w-full bg-surface-container-highest border-none rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
              placeholder="Search products, SKUs, or categories..." 
              type="text" 
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-24 mt-20 flex-1 h-[calc(100vh-5rem)] flex overflow-hidden w-full">
        {/* Product Grid Section */}
        <section className="flex-1 overflow-y-auto p-8 bg-surface">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">Today's Menu</h2>
              <p className="text-on-surface-variant text-sm mt-1">Curated premium selections</p>
            </div>
            {/* Contextual Filters */}
            <div className="hidden lg:flex gap-2">
              <button className="px-4 py-2 rounded-full bg-surface-container-lowest text-primary text-xs font-bold uppercase tracking-widest shadow-sm cursor-pointer">All Items</button>
              <button className="px-4 py-2 rounded-full text-on-surface-variant text-xs font-bold uppercase tracking-widest hover:bg-surface-container-low transition-all cursor-pointer">Drinks</button>
              <button className="px-4 py-2 rounded-full text-on-surface-variant text-xs font-bold uppercase tracking-widest hover:bg-surface-container-low transition-all cursor-pointer">Food</button>
            </div>
          </div>
          
          <Suspense fallback={<ProductGridSkeleton />}>
            <ProductGrid />
          </Suspense>
        </section>

        {/* Right Cart Panel */}
        <CartPanel />
      </main>
    </>
  );
}
