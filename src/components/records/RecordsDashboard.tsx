"use client";

import { useState, useEffect } from "react";
import { getRecordDetails } from "@/actions/records";
import { DailyRecord, Order, Expense, OrderItem, Product } from "@/generated/prisma";
import { format } from "date-fns";

type MinimalDailyRecord = DailyRecord & {
  _count: { orders: number; expenses: number };
};

type DeepOrder = Order & {
  orderItems: (OrderItem & { product: Product })[];
};

type DetailedDailyRecord = DailyRecord & {
  orders: DeepOrder[];
  expenses: Expense[];
};

export function RecordsDashboard({ initialRecords }: { initialRecords: MinimalDailyRecord[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(initialRecords.length > 0 ? initialRecords[0].id : null);
  const [details, setDetails] = useState<DetailedDailyRecord | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!selectedId) return;
    let isMounted = true;

    async function fetchDetails() {
      setIsLoading(true);
      const data = await getRecordDetails(selectedId!);
      if (isMounted) {
        setDetails(data as DetailedDailyRecord);
        setIsLoading(false);
      }
    }

    fetchDetails();

    return () => {
      isMounted = false;
    };
  }, [selectedId]);

  return (
    <>
      {/* Left Pane: Record List */}
      <section className="w-[380px] h-full flex flex-col bg-surface-container-low shrink-0 border-r border-outline-variant/10 shadow-[8px_0_30px_rgb(0,0,0,0.02)] z-10 transition-all">
        <div className="p-8 pb-4">
          <h2 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight mb-2">Chronology</h2>
          <p className="text-on-surface-variant text-sm font-medium">Historical performance metrics</p>
        </div>
        
        <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-3">
          {initialRecords.length === 0 ? (
            <div className="text-center p-6 text-on-surface-variant/50 flex flex-col items-center">
              <span className="material-symbols-outlined text-4xl mb-2">calendar_month</span>
              <p className="text-sm font-medium">No records found.</p>
            </div>
          ) : (
            initialRecords.map((record) => (
              <button
                key={record.id}
                onClick={() => setSelectedId(record.id)}
                className={`w-full text-left p-5 rounded-2xl transition-all duration-300 font-body ${
                  selectedId === record.id
                    ? "bg-surface-container-lowest shadow-sm scale-[0.98] border border-transparent"
                    : "bg-transparent hover:bg-surface-container-highest border border-transparent"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`font-headline font-bold text-base ${selectedId === record.id ? "text-primary" : "text-on-surface"}`}>
                    {format(new Date(record.date), "MMM dd, yyyy")}
                  </span>
                  <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {record._count.orders} Orders
                  </span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-xs font-medium text-outline-variant">Sales vs Net</span>
                  <div className="text-right">
                    <span className="block text-xs font-semibold text-on-surface-variant line-through opacity-60">₱{record.totalSales.toFixed(2)}</span>
                    <span className={`block font-extrabold font-headline ${selectedId === record.id ? "text-primary" : "text-on-surface"}`}>₱{record.netProfit.toFixed(2)}</span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </section>

      {/* Right Pane: Detailed Analytics & Feed */}
      <section className="flex-1 h-full overflow-y-auto bg-surface p-10">
        {!selectedId ? (
          <div className="h-full flex flex-col items-center justify-center text-on-surface-variant/40">
            <span className="material-symbols-outlined text-6xl mb-4">analytics</span>
            <p className="text-lg font-headline font-bold">Select a date to view analytics</p>
          </div>
        ) : isLoading || !details ? (
          <div className="h-full flex flex-col items-center justify-center text-primary/40 animate-pulse">
            <div className="w-12 h-12 rounded-full border-4 border-current border-t-transparent animate-spin mb-4" />
            <p className="font-headline font-bold">Loading Ledger...</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 relative" id="daily-record-doc">
            {/* Print CSS specific to the daily record */}
            <style dangerouslySetInnerHTML={{ __html: `
              @media print {
                body * {
                  visibility: hidden;
                }
                #daily-record-doc, #daily-record-doc * {
                  visibility: visible;
                }
                #daily-record-doc {
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                  margin: 0;
                  padding: 2rem;
                }
                button { display: none !important; }
              }
            `}} />
            {/* Header */}
            <header className="mb-10 flex items-center justify-between">
              <div>
                <h2 className="font-headline text-4xl font-black text-on-surface mb-2">
                  {format(new Date(details.date), "EEEE, MMMM do")}
                </h2>
                <div className="flex gap-3 text-sm font-medium text-on-surface-variant">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">receipt_long</span> {details.orders.length} Receipts</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">payments</span> {details.expenses.length} Expenses</span>
                </div>
              </div>
              
              <button onClick={() => window.print()} className="px-5 py-3 rounded-xl bg-surface-container-lowest text-primary font-bold shadow-sm hover:shadow-md transition-all flex items-center gap-2 text-sm uppercase tracking-widest cursor-pointer print:hidden">
                <span className="material-symbols-outlined text-lg">print</span> Print Daily
              </button>
            </header>

            {/* Metric Cards Top Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col relative overflow-hidden group">
                <div className="absolute -right-6 -top-6 w-32 h-32 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700 blur-2xl" />
                <span className="text-sm font-bold uppercase tracking-widest text-outline-variant mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary/50">trending_up</span> Gross Sales
                </span>
                <span className="font-headline text-4xl font-black text-on-surface">₱{details.totalSales.toFixed(2)}</span>
              </div>
              <div className="p-6 rounded-3xl bg-surface-container-lowest shadow-sm flex flex-col relative overflow-hidden group">
                <div className="absolute -right-6 -top-6 w-32 h-32 bg-error/5 rounded-full group-hover:scale-150 transition-transform duration-700 blur-2xl" />
                <span className="text-sm font-bold uppercase tracking-widest text-outline-variant mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-error/50">money_off</span> Expenses
                </span>
                <span className="font-headline text-4xl font-black text-on-surface">₱{details.totalExpenses.toFixed(2)}</span>
              </div>
              <div className="p-6 rounded-3xl primary-gradient text-white shadow-xl shadow-primary/20 flex flex-col relative overflow-hidden">
                <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <span className="text-sm font-bold uppercase tracking-widest text-white/80 mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-white/50">account_balance_wallet</span> Net Profit
                </span>
                <span className="font-headline text-4xl font-black">₱{details.netProfit.toFixed(2)}</span>
              </div>
            </div>

            {/* Transaction Feed */}
            <div className="bg-surface-container-lowest rounded-3xl shadow-sm p-8">
              <h3 className="font-headline text-xl font-bold text-on-surface mb-6">Transaction Ledger</h3>
              
              <div className="space-y-6">

                {/* Unified ledger starts here */}
                {(() => {
                  const unifiedFeed = [
                    ...details.orders.map(o => ({
                      type: 'ORDER',
                      id: o.id,
                      amount: o.totalAmount,
                      date: new Date(o.createdAt),
                      status: o.status,
                      items: o.orderItems.map(i => `${i.quantity}x ${i.product.name}`).join(', '),
                      icon: 'receipt',
                      color: 'text-primary'
                    })),
                    ...details.expenses.map(e => ({
                      type: 'EXPENSE',
                      id: e.id,
                      amount: e.amount,
                      date: new Date(e.createdAt),
                      status: 'PAID',
                      items: e.label,
                      icon: 'money_off',
                      color: 'text-error'
                    }))
                  ].sort((a, b) => b.date.getTime() - a.date.getTime());

                  if (unifiedFeed.length === 0) {
                    return <p className="text-center text-sm font-medium text-outline-variant py-8">No transactions recorded for this day.</p>;
                  }

                  return unifiedFeed.map(item => (
                    <div key={item.id} className="flex gap-6 group p-4 -mx-4 rounded-2xl hover:bg-surface transition-colors cursor-pointer">
                      <div className={`w-12 h-12 rounded-full bg-surface-container flex items-center justify-center flex-shrink-0 text-on-surface-variant group-hover:bg-primary/10 transition-colors ${item.color}`}>
                        <span className="material-symbols-outlined">{item.icon}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-on-surface text-base">
                            {item.type === 'ORDER' ? `Order #${item.id.substring(item.id.length - 6).toUpperCase()}` : `Expense`}
                          </h4>
                          <span className={`font-headline font-black text-lg ${item.color}`}>
                            {item.type === 'EXPENSE' ? '- ' : ''}₱{item.amount.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-medium text-outline-variant">
                          <span>{format(item.date, "h:mm a")}</span>
                          <span className="bg-surface text-on-surface-variant text-[10px] px-2 py-0.5 rounded-md uppercase tracking-widest">
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant font-medium mt-3 leading-relaxed opacity-80 decoration-slice line-clamp-2">
                            {item.items}
                        </p>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
