import { Sidebar } from "@/components/layout/Sidebar";
import { getTodaysExpenses } from "@/actions/expenses";
import { ExpenseForm } from "@/components/expenses/ExpenseForm";
import { ExpenseLedger } from "@/components/expenses/ExpenseLedger";

export default async function ExpensesPage() {
  const { expenses, totalExpenses } = await getTodaysExpenses();

  return (
    <>
      <Sidebar />

      {/* TopNavBar */}
      <header className="fixed top-0 left-24 right-0 flex justify-between items-center px-8 z-30 h-20 bg-surface/95 backdrop-blur font-headline font-semibold border-b border-transparent">
        <div className="flex items-center gap-8 w-2/3">
          <h1 className="text-xl font-black text-on-surface tracking-tight truncate">Operating Expenses</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-24 mt-20 flex-1 h-[calc(100vh-5rem)] flex overflow-hidden w-full">
        {/* Left Pane: Input Form */}
        <section className="w-[450px] shrink-0 bg-surface-container-low border-r border-outline-variant/10 shadow-[8px_0_30px_rgb(0,0,0,0.02)] z-10 p-8 overflow-y-auto">
           <div className="mb-10">
             <h2 className="font-headline text-3xl font-black text-on-surface tracking-tight leading-tight">Log Outflow</h2>
             <p className="text-on-surface-variant text-sm mt-2 font-medium">Record daily business expenses to accurately reflect your ledger's net profit.</p>
           </div>
           
           <ExpenseForm />
        </section>

        {/* Right Pane: Today's Ledger */}
        <section className="flex-1 overflow-y-auto bg-surface p-10">
          <ExpenseLedger expenses={expenses} totalExpenses={totalExpenses} />
        </section>
      </main>
    </>
  );
}
