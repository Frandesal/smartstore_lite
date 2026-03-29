import React from "react";
import { format } from "date-fns";

interface OrderItem {
  id: string;
  product: { name: string };
  quantity: number;
  priceAtPurchase: number;
}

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
  orderItems: OrderItem[];
}

interface ReceiptProps {
  order: CompletedOrder;
  onClose: () => void;
  onPrint: () => void;
}

export function ReceiptModal({ order, onClose, onPrint }: ReceiptProps) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-surface/80 backdrop-blur-md p-4 print:bg-transparent print:p-0">
      
      {/* Receipt Container - Scaled precisely mimicking 80mm thermal paper */}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[400px] overflow-hidden flex flex-col print:rounded-none print:shadow-none print:max-w-none print:w-[300px]">
         
         <div id="thermal-receipt" className="p-8 text-black font-mono flex flex-col text-sm print:p-2 bg-white">
            {/* Header */}
            <div className="text-center mb-6">
               <h2 className="font-black text-2xl tracking-tighter uppercase mb-1">SmartStore</h2>
               <p className="text-xs text-black/60">123 Commerce Avenue</p>
               <p className="text-xs text-black/60">VAT REG TIN: 123-456-789-000</p>
            </div>

            <div className="border-b-2 border-dashed border-black/20 mb-4 pb-4 flex flex-col gap-1 text-xs">
               <div className="flex justify-between">
                  <span>DATE:</span>
                  <span>{format(new Date(order.createdAt), "MM/dd/yy hh:mm a")}</span>
               </div>
               <div className="flex justify-between">
                  <span>OR #:</span>
                  <span>{order.id.slice(-8).toUpperCase()}</span>
               </div>
               <div className="flex justify-between">
                  <span>CUSTOMER:</span>
                  <span className="font-bold">{order.customerName || "Walk-in"}</span>
               </div>
               <div className="flex justify-between">
                  <span>CASHIER:</span>
                  <span>ADMIN</span>
               </div>
            </div>

            {/* Items */}
            <div className="mb-4">
               {order.orderItems.map((item: OrderItem) => (
                 <div key={item.id} className="flex justify-between mb-2">
                    <div className="flex-1 pr-2">
                      <span className="block font-bold">{item.product.name}</span>
                      <span className="text-xs">{item.quantity} x {item.priceAtPurchase.toFixed(2)}</span>
                    </div>
                    <span className="font-bold">{(item.quantity * item.priceAtPurchase).toFixed(2)}</span>
                 </div>
               ))}
            </div>

            {/* Totals Box */}
            <div className="border-t-2 border-dashed border-black/20 pt-4 flex flex-col gap-1">
               <div className="flex justify-between text-black/60">
                 <span>Subtotal</span>
                 <span>{order.subtotal.toFixed(2)}</span>
               </div>
               
               {order.discountAmount > 0 && (
                 <div className="flex justify-between text-black/60">
                   <span>Discount</span>
                   <span>-{order.discountAmount.toFixed(2)}</span>
                 </div>
               )}

               <div className="flex justify-between text-xl font-black mt-2">
                 <span>TOTAL</span>
                 <span>₱{order.totalAmount.toFixed(2)}</span>
               </div>
               
               <div className="flex justify-between text-xs mt-4">
                  <span>PAYMENT:</span>
                  <span className="font-bold">{order.paymentMethod}</span>
               </div>
               
               {order.paymentMethod === "CASH" && (
                 <>
                   <div className="flex justify-between text-xs">
                      <span>CASH RCV:</span>
                      <span>{order.amountTendered?.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                      <span>CHANGE:</span>
                      <span>{order.changeDue?.toFixed(2)}</span>
                   </div>
                 </>
               )}
            </div>

            {/* Footer */}
            <div className="text-center mt-10 text-xs text-black/60 space-y-1 pb-4">
               <p className="font-bold text-black uppercase">Thank you, come again!</p>
               <p>Powered by SmartStore Lite</p>
            </div>
         </div>

         {/* Non-printable action strip */}
         <div className="bg-surface-container-low p-4 flex gap-3 print:hidden border-t border-outline-variant/10">
            <button 
              onClick={onPrint}
              className="flex-1 py-4 bg-primary text-on-primary rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">print</span> Print Thermal
            </button>
            <button 
              onClick={onClose}
              className="flex-1 py-4 bg-surface text-on-surface rounded-xl font-bold uppercase tracking-widest text-xs border border-outline-variant/20 hover:bg-surface-container-highest transition-colors"
            >
              New Order
            </button>
         </div>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * {
            visibility: hidden;
          }
          #thermal-receipt, #thermal-receipt * {
            visibility: visible;
          }
          #thermal-receipt {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          @page {
            margin: 0;
          }
        }
      `}} />
    </div>
  );
}
