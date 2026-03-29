interface TodayMetrics {
  sales: number;
  expenses: number;
  netProfit: number;
  orders: number;
}

export function TodaySummaryBanner({ metrics }: { metrics: TodayMetrics }) {
  const isActive = metrics.orders > 0;

  return (
    <div className="relative overflow-hidden rounded-[2rem] p-8 primary-gradient shadow-xl">
      {/* Background orb */}
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-32 bottom-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between flex-wrap gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`w-2 h-2 rounded-full ${isActive ? "bg-green-300 animate-pulse" : "bg-white/30"}`} />
            <span className="text-white/70 text-xs font-bold uppercase tracking-widest">Today at a Glance</span>
          </div>
          <h2 className="text-white font-headline text-3xl font-black">
            {isActive ? `₱${metrics.sales.toFixed(2)} collected today` : "No sales recorded yet today"}
          </h2>
          <p className="text-white/60 text-sm font-medium mt-1">
            {metrics.orders > 0 ? `${metrics.orders} order${metrics.orders > 1 ? "s" : ""} processed` : "Ring up the first order to get started"}
          </p>
        </div>

        <div className="flex gap-6">
          <div className="text-right">
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-1">Net Profit</p>
            <p className="text-white font-headline text-2xl font-black">₱{metrics.netProfit.toFixed(2)}</p>
          </div>
          <div className="w-px bg-white/20" />
          <div className="text-right">
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-1">Expenses</p>
            <p className="text-white/80 font-headline text-2xl font-black">₱{metrics.expenses.toFixed(2)}</p>
          </div>
          <div className="w-px bg-white/20" />
          <div className="text-right">
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-1">Orders</p>
            <p className="text-white font-headline text-2xl font-black">{metrics.orders}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
