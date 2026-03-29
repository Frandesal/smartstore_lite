"use client";

import { useState } from "react";
import { CheckoutPayload } from "@/actions/pos";
import { useCartStore } from "@/store/useCartStore";

interface CheckoutProps {
  onCancel: () => void;
  onSuccess: (payload: CheckoutPayload) => void;
  subtotal: number;
}

export function CheckoutModal({ onCancel, onSuccess, subtotal }: CheckoutProps) {
  const items = useCartStore((s) => s.items);

  const [customerName, setCustomerName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [amountTendered, setAmountTendered] = useState<number | "">("");

  const totalAmount = Math.max(0, subtotal - discountAmount);
  
  const tenderedNumeric = Number(amountTendered);
  const changeDue = paymentMethod === "CASH" ? Math.max(0, tenderedNumeric - totalAmount) : 0;
  
  const isReady = paymentMethod !== "CASH" || (paymentMethod === "CASH" && tenderedNumeric >= totalAmount);

  const handleCheckout = () => {
    if (!isReady) return;
    
    onSuccess({
      items,
      customerName,
      paymentMethod,
      discountAmount,
      amountTendered: paymentMethod === "CASH" ? tenderedNumeric : null,
      changeDue: paymentMethod === "CASH" ? changeDue : null
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
       <div className="bg-surface-container-lowest rounded-3xl shadow-2xl w-full max-w-2xl flex overflow-hidden border border-outline-variant/10">
          
          {/* Left Side: Inputs */}
          <div className="w-[60%] p-8 border-r border-outline-variant/10">
             <h2 className="font-headline text-2xl font-black text-on-surface mb-6">Checkout</h2>
             
             <div className="space-y-5">
                {/* Customer Name */}
                <div>
                   <label className="text-xs font-bold uppercase tracking-widest text-outline-variant block mb-2">Customer Name</label>
                   <input 
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Walk-in"
                      className="w-full bg-surface-container-highest border-none rounded-xl py-3 px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20"
                   />
                </div>

                {/* MOP Options */}
                <div>
                   <label className="text-xs font-bold uppercase tracking-widest text-outline-variant block mb-2">Payment Method</label>
                   <div className="flex gap-2">
                       {["CASH", "CARD", "GCASH"].map(mop => (
                         <button 
                           key={mop}
                           onClick={() => { setPaymentMethod(mop); setAmountTendered(""); }}
                           className={`flex-1 py-3 px-2 rounded-xl text-xs font-bold tracking-widest uppercase transition-all ${paymentMethod === mop ? "bg-primary text-on-primary shadow-md" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant hover:text-on-surface"}`}
                         >
                            {mop}
                         </button>
                       ))}
                   </div>
                </div>

                {/* Discount */}
                <div>
                   <label className="text-xs font-bold uppercase tracking-widest text-outline-variant block mb-2">Discount (₱ Flat)</label>
                   <input 
                      type="number"
                      min="0"
                      value={discountAmount || ""}
                      onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
                      placeholder="0.00"
                      className="w-full bg-surface-container-highest border-none rounded-xl py-3 px-4 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20"
                   />
                </div>

                {/* Cash Tendered Logic */}
                {paymentMethod === "CASH" && (
                  <div className="animate-in slide-in-from-top-2 opacity-100 fade-in duration-300">
                     <label className="text-xs font-bold uppercase tracking-widest text-outline-variant block mb-2">Amount Tendered</label>
                     <div className="flex gap-2 mb-2">
                         <button onClick={() => setAmountTendered(totalAmount)} className="flex-1 py-2 bg-surface-container-high rounded-lg text-xs font-bold tracking-widest uppercase text-on-surface hover:bg-surface-variant">Exact</button>
                         <button onClick={() => setAmountTendered(500)} className="flex-1 py-2 bg-surface-container-high rounded-lg text-xs font-bold tracking-widest uppercase text-on-surface hover:bg-surface-variant">500</button>
                         <button onClick={() => setAmountTendered(1000)} className="flex-1 py-2 bg-surface-container-high rounded-lg text-xs font-bold tracking-widest uppercase text-on-surface hover:bg-surface-variant">1000</button>
                     </div>
                     <input 
                        type="number"
                        min="0"
                        value={amountTendered}
                        onChange={(e) => setAmountTendered(Number(e.target.value))}
                        placeholder="Enter custom amount..."
                        className="w-full bg-surface-container-highest border-none rounded-xl py-3 px-4 font-headline text-lg font-black outline-none focus:ring-2 focus:ring-primary/20 text-on-surface"
                     />
                  </div>
                )}
             </div>
          </div>

          {/* Right Side: Totals & Action */}
          <div className="w-[40%] bg-surface flex flex-col p-8">
             <div className="flex-1 flex flex-col gap-3">
                 <div className="flex justify-between items-center text-sm font-medium text-outline-variant">
                    <span>Subtotal</span>
                    <span>₱{subtotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between items-center text-sm font-medium text-error">
                    <span>Discount</span>
                    <span>- ₱{discountAmount.toFixed(2)}</span>
                 </div>
                 
                 <div className="my-2 border-t border-dashed border-outline-variant/30" />
                 
                 <div className="flex justify-between items-end text-on-surface">
                    <span className="text-sm font-bold uppercase tracking-widest text-outline-variant">Total</span>
                    <span className="font-headline text-4xl font-black text-primary tracking-tighter">₱{totalAmount.toFixed(2)}</span>
                 </div>

                 {paymentMethod === "CASH" && (
                    <div className="mt-6 p-4 rounded-xl bg-surface-container-low flex flex-col gap-1 items-end text-right border border-outline-variant/10">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-outline-variant">Change Due</span>
                       <span className={`font-headline text-2xl font-black ${changeDue > 0 ? "text-on-surface" : "text-outline-variant"}`}>
                          ₱{changeDue.toFixed(2)}
                       </span>
                    </div>
                 )}
             </div>

             <div className="mt-8 flex flex-col gap-3">
                <button 
                  onClick={handleCheckout}
                  disabled={!isReady}
                  className="w-full py-4 primary-gradient text-white rounded-xl font-headline font-black text-lg uppercase tracking-widest disabled:opacity-50 disabled:grayscale transition-all shadow-xl shadow-primary/20 active:scale-95"
                >
                   Finalize
                </button>
                <button 
                  onClick={onCancel}
                  className="w-full py-4 bg-transparent text-on-surface-variant rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-surface-container-highest transition-colors"
                >
                   Cancel
                </button>
             </div>
          </div>

       </div>
    </div>
  );
}
