interface CategoryData {
  category: string;
  revenue: number;
}

const PALETTE = [
  "#7c4dff", "#4e8bff", "#00b894", "#fd79a8", "#fdcb6e",
  "#6c5ce7", "#00cec9", "#e17055", "#a29bfe", "#55efc4",
];

export function CategoryBreakdown({ data }: { data: CategoryData[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col h-full items-center justify-center text-on-surface-variant/40 border border-dashed border-outline-variant/30">
        <span className="material-symbols-outlined text-5xl mb-3">donut_small</span>
        <p className="font-medium text-sm">No category data yet.</p>
      </div>
    );
  }

  const total = data.reduce((s, d) => s + d.revenue, 0);

  // Build conic-gradient segments
  let cumulative = 0;
  const segments = data.map((d, i) => {
    const pct = (d.revenue / total) * 100;
    const start = cumulative;
    cumulative += pct;
    return { ...d, pct, start, color: PALETTE[i % PALETTE.length] };
  });

  const gradientStr = segments
    .map((s) => `${s.color} ${s.start.toFixed(1)}% ${(s.start + s.pct).toFixed(1)}%`)
    .join(", ");

  return (
    <div className="bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col h-full">
      <h3 className="font-headline text-2xl font-black mb-1 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">donut_small</span>
        Revenue by Category
      </h3>
      <span className="text-sm font-bold uppercase tracking-widest text-outline-variant mb-8">All-time breakdown</span>

      {/* Donut chart */}
      <div className="flex items-center gap-8">
        <div className="relative flex-shrink-0">
          <div
            className="w-40 h-40 rounded-full"
            style={{ background: `conic-gradient(${gradientStr})` }}
          />
          {/* Center hole */}
          <div className="absolute inset-4 bg-surface-container-lowest rounded-full flex flex-col items-center justify-center">
            <span className="font-headline font-black text-sm text-on-surface">₱{(total / 1000).toFixed(1)}k</span>
            <span className="text-[9px] font-bold text-outline-variant uppercase tracking-wider">Total</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-3 flex-1">
          {segments.map((s) => (
            <div key={s.category} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                <span className="text-sm font-semibold text-on-surface-variant truncate max-w-[120px]">{s.category}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-black text-on-surface">₱{s.revenue.toFixed(0)}</span>
                <span className="text-[10px] font-bold text-outline-variant ml-1">{s.pct.toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
