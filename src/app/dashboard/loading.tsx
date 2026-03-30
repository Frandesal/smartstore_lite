export default function LoadingDashboard() {
  return (
    <div className="p-8 pb-32 animate-pulse mx-auto w-full max-w-[1400px]">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="h-8 w-64 bg-surface-container-highest rounded-lg mb-2" />
          <div className="h-4 w-48 bg-surface-container-highest rounded-md" />
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
           <div key={i} className="p-6 rounded-[2rem] bg-surface-container-highest h-32" />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="xl:col-span-2 bg-surface-container-highest rounded-3xl p-6 h-[400px]" />
        
        {/* Low Stock Alerts */}
        <div className="bg-surface-container-highest rounded-3xl p-6 h-[400px]" />
      </div>
    </div>
  );
}
