"use client";

import { useCartStore } from "@/store/useCartStore";
import { Product } from "@/generated/prisma";

function getStockState(stock: number): "ok" | "low" | "critical" | "out" {
  if (stock === 0) return "out";
  if (stock <= 5)  return "critical";
  if (stock <= 15) return "low";
  return "ok";
}

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const cartItems = useCartStore((state) => state.items);

  const inCart = cartItems.find((i) => i.productId === product.id);
  const effectiveStock = product.stockLevel - (inCart?.quantity ?? 0);
  const stockState = getStockState(effectiveStock);
  const isOutOfStock = stockState === "out";

  const getGradient = (name: string) => {
    const gradients = [
      "linear-gradient(135deg, #e8e8e8 0%, #d0d5d8 100%)",
      "linear-gradient(135deg, #eef1f3 0%, #dfe3e6 100%)",
      "linear-gradient(135deg, #d9dde0 0%, #babfff 100%)",
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return gradients[Math.abs(hash) % gradients.length];
  };

  const StockBadge = () => {
    if (stockState === "out") return (
      <div className="absolute top-3 right-3 bg-error/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-white uppercase shadow-sm">
        Out of Stock
      </div>
    );
    if (stockState === "critical") return (
      <div className="absolute top-3 right-3 bg-error/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-error uppercase shadow-sm border border-error/30">
        Only {effectiveStock} left!
      </div>
    );
    if (stockState === "low") return (
      <div className="absolute top-3 right-3 bg-[rgb(246,190,79)]/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-[rgb(90,60,0)] uppercase shadow-sm">
        Low · {effectiveStock}
      </div>
    );
    return (
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase shadow-sm">
        In Stock
      </div>
    );
  };

  return (
    <div className={`group bg-surface-container-lowest rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col border border-transparent hover:border-outline-variant/10 ${isOutOfStock ? "opacity-60 grayscale" : "cursor-pointer"}`}>
      <div className="relative h-56 w-full rounded-xl overflow-hidden mb-4 bg-surface-container-highest">
        <div
          className={`w-full h-full transition-transform duration-500 ease-out flex items-center justify-center font-headline text-on-surface-variant/40 font-bold ${!isOutOfStock ? "group-hover:scale-105" : ""}`}
          style={{ background: getGradient(product.name) }}
        >
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span className="material-symbols-outlined text-5xl opacity-50">fastfood</span>
          )}
        </div>

        <StockBadge />

        {/* Cart qty indicator */}
        {inCart && inCart.quantity > 0 && (
          <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">
            {inCart.quantity} in cart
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
        disabled={isOutOfStock}
        onClick={() => !isOutOfStock && addToCart(product)}
        className={`mt-auto w-full py-4 rounded-xl font-bold tracking-wide flex items-center justify-center gap-2 active:scale-95 transition-all focus:outline-none ${
          isOutOfStock
            ? "bg-surface-container-high text-on-surface-variant cursor-not-allowed"
            : "primary-gradient text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 cursor-pointer"
        }`}
      >
        <span className="material-symbols-outlined text-xl">
          {isOutOfStock ? "remove_shopping_cart" : "add_shopping_cart"}
        </span>
        {isOutOfStock ? "Unavailable" : "Add to Cart"}
      </button>
    </div>
  );
}
