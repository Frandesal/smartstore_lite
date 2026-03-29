import { db } from "@/lib/db";
import { ProductCard } from "./ProductCard";

export async function ProductGrid() {
  const products = await db.product.findMany({
    where: { isActive: true },
    orderBy: [
      { category: "asc" },
      { name: "asc" }
    ]
  });

  // Group by category to build the grid
  const groupedProducts = products.reduce((acc, product) => {
    acc[product.category] = acc[product.category] || [];
    acc[product.category].push(product);
    return acc;
  }, {} as Record<string, typeof products>);

  return (
    <div className="space-y-12 pb-12">
      {Object.entries(groupedProducts).map(([category, items]) => (
        <section key={category}>
          {/* Subtle category header utilizing the Signature Shift (all-caps, tight spacing) */}
          <h3 className="font-label text-sm uppercase tracking-[0.05em] font-bold text-outline-variant mb-6 px-1">
            {category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}

      {products.length === 0 && (
        <div className="mt-12 p-6 rounded-2xl bg-surface-container-high border-dashed border-2 border-outline-variant/20 flex flex-col items-center justify-center text-center opacity-60 h-64">
           <span className="material-symbols-outlined text-5xl mb-3">inventory_2</span>
           <p className="text-sm font-medium">No active products found.</p>
        </div>
      )}
    </div>
  );
}
