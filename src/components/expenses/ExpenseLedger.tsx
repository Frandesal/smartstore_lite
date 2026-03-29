import { Expense } from "@/generated/prisma";
import { format } from "date-fns";

export function ExpenseLedger({ expenses, totalExpenses }: { expenses: Expense[], totalExpenses: number }) {
  // Map standard categories to visual icons
  const getIcon = (cat: string) => {
    switch (cat.toLowerCase()) {
      case "salary": return "account_balance_wallet";
      case "supplies": return "inventory_2";
      case "utility": return "bolt";
      case "repairs": return "build";
      default: return "receipt_long";
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Today's Outflow KPI */}
      <div className="mb-10 p-8 rounded-[2rem] bg-surface-container-lowest shadow-sm flex flex-col relative overflow-hidden group">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-error/5 rounded-full group-hover:scale-[2] transition-transform duration-1000 blur-3xl pointer-events-none" />
        <span className="text-sm font-bold uppercase tracking-widest text-outline-variant mb-4 flex items-center gap-2">
           <span className="material-symbols-outlined text-error/60">money_off</span> Today's Recorded Outflows
        </span>
        <span className="font-headline text-5xl font-black text-on-surface">₱{totalExpenses.toFixed(2)}</span>
      </div>

      <h3 className="font-headline text-2xl font-black text-on-surface mb-6">Today's Ledger</h3>
      
      {expenses.length === 0 ? (
         <div className="p-10 rounded-3xl bg-surface-container-lowest border-dashed border-2 border-outline-variant/20 flex flex-col items-center justify-center text-center opacity-60">
            <span className="material-symbols-outlined text-5xl mb-4">account_balance</span>
            <p className="text-base font-medium">No expenses logged for today yet.</p>
         </div>
      ) : (
        <div className="space-y-4">
          {expenses.map(expense => (
            <div key={expense.id} className="group p-5 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex items-center gap-5 border border-transparent hover:border-outline-variant/10">
               <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant flex-shrink-0 group-hover:bg-error/10 group-hover:text-error transition-colors">
                 <span className="material-symbols-outlined text-[28px]">{getIcon(expense.category)}</span>
               </div>
               
               <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                     <h4 className="font-bold text-on-surface text-lg truncate pr-4">{expense.label}</h4>
                     <span className="font-headline font-black text-xl text-error shrink-0 border-b border-error/20 pb-0.5">₱{expense.amount.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium text-outline-variant">
                     <span className="bg-surface text-on-surface-variant text-[10px] px-2 py-0.5 rounded-md uppercase tracking-widest border border-outline-variant/10">
                       {expense.category}
                     </span>
                     <span>•</span>
                     <span>{format(new Date(expense.createdAt), "h:mm a")}</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
