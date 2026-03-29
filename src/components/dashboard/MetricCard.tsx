import React from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: string;
  primary?: boolean;
  colorClass?: string;
}

export function MetricCard({ title, value, icon, trend, primary = false, colorClass = "text-primary" }: MetricCardProps) {
  if (primary) {
    return (
      <div className="p-8 rounded-[2rem] primary-gradient text-white shadow-xl shadow-primary/20 flex relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700 blur-3xl pointer-events-none" />
        <div className="flex-1">
          <span className="text-sm font-bold uppercase tracking-widest text-white/80 mb-2 block">{title}</span>
          <span className="font-headline text-5xl font-black">{value}</span>
          {trend && (
            <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full font-bold mt-4 inline-block">{trend}</span>
          )}
        </div>
        <div className="h-full flex items-center justify-center pr-2">
            <span className="material-symbols-outlined text-6xl text-white/50">{icon}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 rounded-[2rem] bg-surface-container-lowest shadow-[8px_0_30px_rgb(0,0,0,0.02)] flex flex-col relative overflow-hidden group border border-transparent hover:border-outline-variant/10 transition-all duration-300 hover:-translate-y-1">
      <div className={`absolute -right-8 -top-8 w-32 h-32 bg-current opacity-5 rounded-full group-hover:scale-[2] transition-transform duration-700 blur-3xl pointer-events-none ${colorClass}`} />
      
      <div className="flex justify-between items-start mb-6">
        <span className="text-sm font-bold uppercase tracking-widest text-outline-variant">{title}</span>
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-current opacity-10`} />
        <span className={`material-symbols-outlined absolute top-10 right-11 text-2xl ${colorClass}`}>{icon}</span>
      </div>
      
      <div className="flex items-end gap-3 mt-auto">
        <span className="font-headline text-4xl font-black text-on-surface tracking-tight">{value}</span>
      </div>
      {trend && (
          <span className="text-sm font-bold text-on-surface-variant mt-2 border-t border-outline-variant/10 pt-2">{trend}</span>
      )}
    </div>
  );
}
