import React from "react";

interface TopProduct {
  name: string;
  category: string;
  quantity: number;
  revenue: number;
}

export function TopSellersList({ items }: { items: TopProduct[] }) {
  if (!items || items.length === 0) {
     return (
        <div className="w-full p-8 flex items-center justify-center bg-surface-container-highest rounded-3xl border border-dashed border-outline-variant/30 text-on-surface-variant/50">
           <p className="font-medium text-sm">No sales data logged.</p>
        </div>
      );
  }

  return (
    <div className="bg-surface-container-lowest shadow-[8px_0_30px_rgb(0,0,0,0.02)] rounded-[2rem] p-8 w-full flex flex-col h-full">
      <div className="flex justify-between items-start mb-8 text-on-surface w-full">
         <div>
            <h3 className="font-headline text-2xl font-black mb-1 flex items-center gap-2">
               <span className="material-symbols-outlined text-error">stars</span>
               Bestsellers List
            </h3>
            <span className="text-sm font-bold uppercase tracking-widest text-outline-variant">Highest Gross Revenue Generation</span>
         </div>
      </div>

      <div className="flex-1 flex flex-col gap-4">
         {items.map((item, index) => (
             <div 
               key={index}
               className="flex items-center justify-between p-4 rounded-2xl transition-colors hover:bg-surface-container-high border border-transparent hover:border-outline-variant/10 group cursor-pointer"
             >
                <div className="flex items-center gap-5">
                   {/* Rank Badge */}
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center font-headline font-black text-sm ${
                      index === 0 ? "bg-primary text-white shadow-md shadow-primary/30" :
                      index === 1 ? "bg-surface-container-high text-on-surface shadow-sm border border-outline-variant/20" :
                      index === 2 ? "bg-[rgb(180,110,65)] text-white shadow-sm" :
                      "bg-surface text-on-surface-variant"
                   }`}>
                     {index + 1}
                   </div>
                   
                   <div className="flex flex-col min-w-0">
                      <h4 className="font-bold text-on-surface text-base truncate pr-2 group-hover:text-primary transition-colors">{item.name}</h4>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-outline-variant mt-0.5">
                         <span className="bg-surface px-2 rounded-md">{item.category}</span>
                         <span>•</span>
                         <span>{item.quantity} UNITS</span>
                      </div>
                   </div>
                </div>

                {/* Revenue Tag */}
                <span className="font-headline font-black text-lg text-on-surface">₱{item.revenue.toFixed(2)}</span>
             </div>
         ))}
      </div>
    </div>
  );
}
