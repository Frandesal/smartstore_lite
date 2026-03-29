import React from "react";
import { format } from "date-fns";

interface RecordData {
  id: string;
  date: Date;
  totalSales: number;
  netProfit: number;
}

export function PerformanceChart({ data }: { data: RecordData[] }) {
  // If no data, show empty state
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-64 flex flex-col items-center justify-center bg-surface-container-highest rounded-3xl border border-dashed border-outline-variant/30 text-on-surface-variant/50">
         <span className="material-symbols-outlined text-4xl mb-2">bar_chart</span>
         <p className="font-medium text-sm">Insufficient data to generate trends.</p>
      </div>
    );
  }

  // Find the max value to construct the CSS grid baseline
  const maxSales = Math.max(...data.map(d => d.totalSales), 1); 

  return (
    <div className="bg-surface-container-lowest shadow-[8px_0_30px_rgb(0,0,0,0.02)] rounded-[2rem] p-8 h-full flex flex-col relative w-full overflow-hidden">
      <div className="flex justify-between items-start mb-10 text-on-surface w-full">
         <div>
            <h3 className="font-headline text-2xl font-black mb-1 flex items-center gap-2">
               <span className="material-symbols-outlined text-primary">stacked_bar_chart</span>
               7-Day Trajectory
            </h3>
            <span className="text-sm font-bold uppercase tracking-widest text-outline-variant">Gross vs Net Trailing Chart</span>
         </div>
      </div>

      <div className="flex-1 w-full flex items-end justify-between gap-4 mt-auto mb-4 relative z-10 h-72">
        {/* Render Y-Axis visually via absolute background lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
           {[...Array(4)].map((_, i) => (
             <div key={i} className="w-full border-t border-outline-variant/10 relative">
               {/* Optional: label the lines */}
             </div>
           ))}
        </div>
        
        {data.map((day) => {
          // Calculate native CSS percentage heights
          // Prevent standard CSS clipping by adding small buffers
          const salesHeight = `${String(Math.max((day.totalSales / maxSales) * 100, 2))}%`;
          const profitHeight = `${String(Math.max((day.netProfit / maxSales) * 100, 0))}%`;

          return (
            <div key={day.id} className="group flex-1 flex flex-col items-center justify-end h-full relative z-10 w-full">
               
               {/* Sales Bar Background */}
               <div 
                 className="w-[85%] max-w-16 bg-surface-container-highest rounded-t-2xl relative overflow-hidden flex flex-col justify-end transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-surface-variant group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] cursor-pointer"
                 style={{ height: salesHeight }}
               >
                 
                 {/* Internal nested Profit Bar fill */}
                 <div 
                   className="w-full absolute bottom-0 left-0 primary-gradient rounded-t-2xl shadow-inner transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                   style={{ height: profitHeight !== "0%" ? `${String((day.netProfit / Math.max(day.totalSales, 1)) * 100)}%` : "0%" }}
                 />
                 
                 {/* Tooltip Hover Overlay */}
                 <div className="absolute inset-x-0 bottom-full mb-4 flex-col items-center justify-end hidden group-hover:flex z-50">
                    <span className="bg-surface text-on-surface text-xs font-black shadow-lg rounded-xl px-4 py-3 whitespace-nowrap mb-1 flex gap-4">
                       <span className="text-outline-variant text-[10px] flex flex-col text-right">GROSS<span className="text-on-surface text-sm">₱{day.totalSales.toFixed(0)}</span></span>
                       <span className="text-primary/70 text-[10px] flex flex-col text-left">NET<span className="text-primary text-sm">₱{day.netProfit.toFixed(0)}</span></span>
                    </span>
                    {/* Tooltip notch */}
                    <div className="w-3 h-3 bg-surface rotate-45 -mt-2.5 shadow-xl -z-10" />
                 </div>
               </div>

               {/* X-Axis Date String */}
               <span className="text-xs font-bold uppercase tracking-widest text-outline-variant mt-4 text-center group-hover:text-primary transition-colors">
                 {format(new Date(day.date), "EEE")}
               </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
