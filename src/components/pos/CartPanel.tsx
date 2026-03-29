"use client";

import { useCartStore } from "@/store/useCartStore";
import { checkoutAction, CheckoutPayload } from "@/actions/pos";
import { useState } from "react";
import { CheckoutModal } from "./CheckoutModal";
import { ReceiptModal } from "./ReceiptModal";

// Re-use the same OrderItem/CompletedOrder shape from ReceiptModal
interface CompletedOrder {
  id: string;
  createdAt: string | Date;
  customerName?: string;
  subtotal: number;
  discountAmount: number;
  totalAmount: number;
  paymentMethod: string;
  amountTendered?: number;
  changeDue?: number;
  orderItems: { id: string; product: { name: string }; quantity: number; priceAtPurchase: number }[];
}

export function CartPanel() {
  const { items, updateQuantity, removeFromCart, clearCart, cartTotal } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Modal State Control
  const [showCheckout, setShowCheckout] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  const subTotalAmount = cartTotal(); // Using base price from store as subtotal before discount

  const handleFinalizeOrder = async (payload: CheckoutPayload) => {
    setIsProcessing(true);
    try {
      const result = await checkoutAction(payload);
      if (result.success) {
        setCompletedOrder(result.order as CompletedOrder);
        setShowCheckout(false);
      } else {
        alert("Failed to checkout: " + result.error);
      }
    } catch {
      alert("Error during checkout. Consult logs.");
    } finally {
      setIsProcessing(false);
    }
  };

  const hasItems = items.length > 0;

  return (
    <aside className="w-[400px] h-full flex flex-col bg-surface-container-low border-l border-outline-variant/10 shrink-0 print:hidden relative z-40">
      
      {showCheckout && (
        <CheckoutModal 
          onCancel={() => setShowCheckout(false)} 
          onSuccess={handleFinalizeOrder} 
          subtotal={subTotalAmount} 
        />
      )}
      
      {completedOrder && (
        <ReceiptModal 
          order={completedOrder} 
          onPrint={() => window.print()} 
          onClose={() => {
             setCompletedOrder(null);
             clearCart();
          }} 
        />
      )}

      <div className="p-8 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-headline text-2xl font-extrabold text-on-surface">Your Cart</h2>
          <span className="bg-primary text-white text-xs px-2.5 py-1 rounded-full font-bold">
            {items.reduce((acc, i) => acc + i.quantity, 0)} ITEMS
          </span>
        </div>

        {hasItems ? (
          <div className="flex flex-col gap-6">
            {items.map((item) => (
              <div key={item.productId} className="flex gap-4 items-center group">
                <div className="w-16 h-16 rounded-xl flex-shrink-0 bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant/10">
                  <span className="material-symbols-outlined text-outline-variant">fastfood</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-on-surface text-sm truncate">{item.name}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <button 
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-6 h-6 rounded-full bg-surface-container-highest hover:bg-surface-variant flex items-center justify-center text-xs transition-colors cursor-pointer disabled:opacity-50"
                      disabled={isProcessing}
                    >
                      -
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-6 h-6 rounded-full bg-surface-container-highest hover:bg-surface-variant flex items-center justify-center text-xs transition-colors cursor-pointer disabled:opacity-50"
                      disabled={isProcessing}
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <div className="text-right pl-2 text-on-surface">
                  <span className="block font-bold">₱{item.price * item.quantity}</span>
                  <button 
                    onClick={() => removeFromCart(item.productId)}
                    className="text-error text-[10px] font-bold uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 p-6 rounded-2xl bg-surface-container-high border-dashed border-2 border-outline-variant/20 flex flex-col items-center justify-center text-center opacity-60">
            <span className="material-symbols-outlined text-4xl mb-2">sell</span>
            <p className="text-xs font-medium">Scan barcode or select items from grid to add more</p>
          </div>
        )}
      </div>

      <div className="p-8 bg-surface-container-lowest shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-[2.5rem]">
        <div className="space-y-3 mb-8">
          <div className="flex justify-between items-center text-sm font-medium text-on-surface-variant mb-6">
            <span>Running Subtotal</span>
            <span className="font-bold">₱{hasItems ? subTotalAmount.toFixed(2) : "0.00"}</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex gap-4">

            <button 
              className="px-6 py-4 rounded-xl bg-surface-container-low text-on-surface font-bold flex items-center justify-center hover:bg-surface-container-high transition-all cursor-pointer text-error"
              onClick={clearCart}
              title="Clear Cart"
            >
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>

          <button 
            onClick={() => setShowCheckout(true)}
            disabled={!hasItems || isProcessing}
            className={`w-full py-6 rounded-[1.25rem] primary-gradient text-white text-lg font-black tracking-[0.05em] uppercase shadow-xl shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isProcessing ? "Processing..." : "Proceed to Checkout"}
            {!isProcessing && <span className="material-symbols-outlined">arrow_forward</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}
