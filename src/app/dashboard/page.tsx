import { Sidebar } from "@/components/layout/Sidebar";
import { getDashboardMetrics } from "@/actions/analytics";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { TopSellersList } from "@/components/dashboard/TopSellersList";

export default async function DashboardPage() {
  const { globals, recentRecords, topSellers } = await getDashboardMetrics();

  // Handle loading or pure empty states securely
  const metrics = globals || { totalSales: 0, totalNetProfit: 0, totalExpenses: 0, totalOrders: 0 };

  return (
    <>
      <Sidebar />

      {/* TopNavBar */}
      <header className="fixed top-0 left-24 right-0 flex justify-between items-center px-8 z-30 h-20 bg-surface/95 backdrop-blur font-headline font-semibold border-b border-transparent">
        <div className="flex items-center gap-8 w-2/3">
           <h1 className="text-xl font-black text-on-surface tracking-tight truncate flex items-center gap-2">
             Analytics Overview
           </h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-surface-container-lowest shadow-sm flex items-center justify-center bg-primary text-on-primary">
              <span className="material-symbols-outlined text-sm">person</span>
            </div>
          </button>
        </div>
      </header>

      {/* Single Pane Layout Root */}
      <main className="ml-24 mt-20 flex-1 h-[calc(100vh-5rem)] flex flex-col overflow-y-auto w-full bg-surface">
         
         <div className="max-w-7xl mx-auto w-full p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
           
           {/* Section 1: KPI Top Row */}
           <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard 
                title="Gross Revenue" 
                value={`₱${metrics.totalSales.toFixed(2)}`} 
                icon="payments" 
                colorClass="text-primary"
              />
              <MetricCard 
                title="Total Expenses" 
                value={`₱${metrics.totalExpenses.toFixed(2)}`} 
                icon="money_off" 
                colorClass="text-error"
              />
              <MetricCard 
                title="Customer Orders" 
                value={String(metrics.totalOrders)} 
                icon="receipt_long" 
                colorClass="text-[rgb(80,180,80)]"
              />
              <MetricCard 
                title="Net Profit" 
                value={`₱${metrics.totalNetProfit.toFixed(2)}`} 
                icon="account_balance_wallet" 
                primary={true}
              />
           </section>

           {/* Section 2: Complex Vis Grid */}
           <section className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 mt-12">
              <div className="w-full flex">
                 <PerformanceChart data={recentRecords} />
              </div>
              <div className="w-full h-full flex">
                 <TopSellersList items={topSellers} />
              </div>
           </section>

         </div>
      </main>
    </>
  );
}
