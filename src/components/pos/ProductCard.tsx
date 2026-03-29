"use client";

import { useCartStore } from "@/store/useCartStore";
import { Product } from "@/generated/prisma";

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  // Dynamic placeholders for the premium concierge look
  const getGradient = (name: string) => {
    const gradients = [
      "linear-gradient(135deg, #e8e8e8 0%, #d0d5d8 100%)",
      "linear-gradient(135deg, #eef1f3 0%, #dfe3e6 100%)",
      "linear-gradient(135deg, #d9dde0 0%, #babfff 100%)"
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return gradients[Math.abs(hash) % gradients.length];
  };

  return (
    <div className="group bg-surface-container-lowest rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer border border-transparent hover:border-outline-variant/10">
      <div className="relative h-56 w-full rounded-xl overflow-hidden mb-4 bg-surface-container-highest">
        {/* Placeholder image representation with scale transition */}
        <div 
          className="w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out flex items-center justify-center font-headline text-on-surface-variant/40 font-bold"
          style={{ background: getGradient(product.name) }}
        >
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span className="material-symbols-outlined text-5xl opacity-50">fastfood</span>
          )}
        </div>
        
        {/* Glassmorphism tag */}
        {product.isActive && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase shadow-sm">
            In Stock
          </div>
        )}
      </div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-headline font-bold text-lg text-on-surface leading-tight mb-1">{product.name}</h3>
          <span className="text-xs text-outline-variant font-medium tracking-wide">SKU: PROD-{product.id.substring(product.id.length - 4).toUpperCase()}</span>
        </div>
        <span className="font-headline font-extrabold text-xl text-primary">₱{product.price}</span>
      </div>

      <button 
        onClick={() => addToCart(product)}
        className="mt-auto w-full py-4 rounded-xl primary-gradient text-white font-bold tracking-wide flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 focus:outline-none"
      >
        <span className="material-symbols-outlined text-xl">add_shopping_cart</span>
        Add to Cart
      </button>
    </div>
  );
}
