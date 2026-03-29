import { Suspense } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { CartPanel } from "@/components/pos/CartPanel";
import { FilteredProductGrid } from "@/components/pos/FilteredProductGrid";
import { getProducts } from "@/actions/pos";
import { getSettings } from "@/actions/settings";

function ProductGridSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="h-9 w-24 bg-surface-container-high rounded-full" />
        ))}
      </div>
      {[1, 2].map((s) => (
        <section key={s}>
          <div className="h-5 w-24 bg-surface-container-high rounded-full mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-surface-container-highest" />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

async function ProductSection() {
  const products = await getProducts();
  return <FilteredProductGrid products={products} />;
}

export default async function POSPage() {
  const settings = await getSettings();

  return (
    <>
      <Sidebar />

      {/* TopNavBar */}
      <header className="fixed top-0 left-24 right-0 flex justify-between items-center px-8 z-30 h-20 bg-surface/95 backdrop-blur font-headline font-semibold">
        <div className="flex items-center gap-8 w-2/3">
          <h1 className="text-xl font-black text-on-surface tracking-tight truncate flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>point_of_sale</span>
            {settings.posTitle}
          </h1>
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
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-24 mt-20 flex-1 h-[calc(100vh-5rem)] flex overflow-hidden w-full">
        <section className="flex-1 overflow-y-auto p-8 bg-surface">
          <div className="mb-8">
            <h2 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">Today&apos;s Menu</h2>
            <p className="text-on-surface-variant text-sm mt-1">
              {settings.storeName} · Filter by category below
            </p>
          </div>
          <Suspense fallback={<ProductGridSkeleton />}>
            <ProductSection />
          </Suspense>
        </section>
        <CartPanel />
      </main>
    </>
  );
}
