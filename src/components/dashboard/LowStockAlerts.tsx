import Link from "next/link";

interface LowStockProduct {
  id: string;
  name: string;
  category: string;
  stockLevel: number;
}

function getSeverity(stock: number) {
  if (stock === 0) return { label: "OUT", cls: "bg-error text-white", bar: "bg-error", width: "0%" };
  if (stock <= 5)  return { label: "CRITICAL", cls: "bg-error/15 text-error", bar: "bg-error", width: `${(stock / 15) * 100}%` };
  return { label: "LOW", cls: "bg-[rgb(246,190,79)]/20 text-[rgb(130,90,0)]", bar: "bg-[rgb(246,190,79)]", width: `${(stock / 15) * 100}%` };
}

export function LowStockAlerts({ products }: { products: LowStockProduct[] }) {
  if (products.length === 0) {
    return (
      <div className="bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col h-full items-center justify-center text-on-surface-variant/40 border border-dashed border-outline-variant/30">
        <span className="material-symbols-outlined text-5xl mb-3 text-primary/40">inventory</span>
        <p className="font-headline font-bold text-sm text-center">All products are well stocked!</p>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col h-full">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h3 className="font-headline text-2xl font-black mb-1 flex items-center gap-2">
            <span className="material-symbols-outlined text-error">warning</span>
            Stock Alerts
          </h3>
          <span className="text-sm font-bold uppercase tracking-widest text-outline-variant">
            {products.length} item{products.length > 1 ? "s" : ""} needing restock
          </span>
        </div>
        <Link
          href="/inventory"
          className="text-xs font-black uppercase tracking-widest text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
        >
          Manage <span className="material-symbols-outlined text-base">arrow_forward</span>
        </Link>
      </div>

      <div className="flex flex-col gap-4 flex-1 overflow-y-auto">
        {products.map((p) => {
          const { label, cls, bar, width } = getSeverity(p.stockLevel);
          return (
            <div key={p.id} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-on-surface">{p.name}</span>
                  <span className="text-xs text-outline-variant font-medium ml-2">{p.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${cls}`}>{label}</span>
                  <span className="font-headline font-black text-sm text-on-surface w-6 text-right">{p.stockLevel}</span>
                </div>
              </div>
              {/* Mini progress bar */}
              <div className="h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${bar}`}
                  style={{ width: p.stockLevel === 0 ? "100%" : width }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <Link
        href="/inventory"
        className="mt-6 w-full py-3 rounded-xl border border-outline-variant/20 text-on-surface-variant text-xs font-black uppercase tracking-widest text-center hover:bg-surface-container-high transition-colors"
      >
        Go to Inventory →
      </Link>
    </div>
  );
}
