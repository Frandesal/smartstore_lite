import { Sidebar } from "@/components/layout/Sidebar";
import { getAdminProducts } from "@/actions/inventory";
import { getCategories } from "@/actions/settings";
import { ProductForm } from "@/components/inventory/ProductForm";
import { CatalogLedger } from "@/components/inventory/CatalogLedger";

export default async function InventoryPage() {
  const [products, categories] = await Promise.all([
    getAdminProducts(),
    getCategories(),
  ]);

  // Seed default categories if none exist from DB yet — fallback list
  const categoryNames = categories.length > 0
    ? categories.map(c => ({ name: c.name, icon: c.icon }))
    : [
        { name: "Drinks", icon: "local_cafe" },
        { name: "Food", icon: "bakery_dining" },
        { name: "Merch", icon: "storefront" },
        { name: "Other", icon: "category" },
      ];

  return (
    <>
      <Sidebar />

      {/* TopNavBar */}
      <header className="fixed top-0 left-24 right-0 flex justify-between items-center px-8 z-30 h-20 bg-surface/95 backdrop-blur font-headline font-semibold border-b border-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
          </div>
          <div>
            <h1 className="text-xl font-black text-on-surface tracking-tight">Inventory Management</h1>
            <p className="text-xs font-medium text-on-surface-variant -mt-0.5">{products.length} products · {categories.length} categories</p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-24 mt-20 flex-1 h-[calc(100vh-5rem)] flex overflow-hidden w-full">
        {/* Left Pane: Input Form */}
        <section className="w-[480px] shrink-0 bg-surface-container-low border-r border-outline-variant/10 shadow-[8px_0_30px_rgb(0,0,0,0.02)] z-10 p-8 overflow-y-auto">
          <div className="mb-8">
            <h2 className="font-headline text-3xl font-black text-on-surface tracking-tight leading-tight">Add New Item</h2>
            <p className="text-on-surface-variant text-sm mt-2 font-medium">Create a new product. Deactivating later won&apos;t affect existing receipts.</p>
          </div>
          <ProductForm categories={categoryNames} />
        </section>

        {/* Right Pane: Live Ledger */}
        <section className="flex-1 overflow-y-auto bg-surface p-10">
          <CatalogLedger products={products} />
        </section>
      </main>
    </>
  );
}
