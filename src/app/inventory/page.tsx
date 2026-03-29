import { Sidebar } from "@/components/layout/Sidebar";
import { getAdminProducts } from "@/actions/inventory";
import { ProductForm } from "@/components/inventory/ProductForm";
import { CatalogLedger } from "@/components/inventory/CatalogLedger";

export default async function InventoryPage() {
  const products = await getAdminProducts();

  return (
    <>
      <Sidebar />

      {/* TopNavBar */}
      <header className="fixed top-0 left-24 right-0 flex justify-between items-center px-8 z-30 h-20 bg-surface/95 backdrop-blur font-headline font-semibold border-b border-transparent">
        <div className="flex items-center gap-8 w-2/3">
          <h1 className="text-xl font-black text-on-surface tracking-tight truncate">Inventory Management</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
             {/* User Avatar Placeholder */}
            <div className="w-8 h-8 rounded-full overflow-hidden border border-surface-container-lowest shadow-sm flex items-center justify-center bg-primary text-on-primary">
              <span className="material-symbols-outlined text-sm">person</span>
            </div>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-24 mt-20 flex-1 h-[calc(100vh-5rem)] flex overflow-hidden w-full">
        {/* Left Pane: Input Form */}
        <section className="w-[480px] shrink-0 bg-surface-container-low border-r border-outline-variant/10 shadow-[8px_0_30px_rgb(0,0,0,0.02)] z-10 p-8 overflow-y-auto">
           <div className="mb-10">
             <h2 className="font-headline text-3xl font-black text-on-surface tracking-tight leading-tight">Add New Item</h2>
             <p className="text-on-surface-variant text-sm mt-2 font-medium">Create a new product for the POS catalog. Deactivating it later will not destroy historical receipts.</p>
           </div>
           
           <ProductForm />
        </section>

        {/* Right Pane: Live Ledger */}
        <section className="flex-1 overflow-y-auto bg-surface p-10">
          <CatalogLedger products={products} />
        </section>
      </main>
    </>
  );
}
