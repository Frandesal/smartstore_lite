"use client";

import { useFormStatus } from "react-dom";
import { addExpenseAction } from "@/actions/expenses";
import { useRef } from "react";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button 
      type="submit" 
      disabled={pending}
      className={`w-full py-5 rounded-2xl text-white font-headline text-lg font-black tracking-[0.05em] uppercase shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${pending ? "bg-surface-variant text-on-surface-variant" : "bg-error shadow-error/30 hover:bg-error/90 hover:scale-[0.98]"}`}
    >
      {pending ? "Recording..." : "Log Expense"}
      {!pending && <span className="material-symbols-outlined">payments</span>}
    </button>
  );
}

export function ExpenseForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (formData: FormData) => {
    const result = await addExpenseAction(formData);
    if (result.success) {
      formRef.current?.reset();
    } else {
      alert("Error: " + result.error);
    }
  };

  return (
    <form ref={formRef} action={handleSubmit} className="flex flex-col gap-6 w-full animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col gap-2">
        <label htmlFor="label" className="text-sm font-bold tracking-widest uppercase text-on-surface-variant ml-1">Title / Description</label>
        <div className="relative">
           <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">edit_note</span>
           <input 
             id="label"
             name="label" 
             required 
             placeholder="e.g. Weekly Restock" 
             className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium placeholder:text-on-surface-variant/40"
           />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="amount" className="text-sm font-bold tracking-widest uppercase text-on-surface-variant ml-1">Amount (₱)</label>
        <div className="relative">
           <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">payments</span>
           <input 
             id="amount"
             name="amount"
             type="number"
             step="0.01" 
             min="0"
             required 
             placeholder="0.00" 
             className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-headline font-black placeholder:text-on-surface-variant/40"
           />
        </div>
      </div>

      <div className="flex flex-col gap-2 mb-4">
         <label htmlFor="category" className="text-sm font-bold tracking-widest uppercase text-on-surface-variant ml-1">Category</label>
         <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none z-10">category</span>
            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none z-10">expand_more</span>
            <select 
              id="category"
              name="category"
              className="w-full bg-surface-container-highest border-none rounded-2xl py-4 pl-12 pr-12 text-base focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium appearance-none cursor-pointer"
              defaultValue="Supplies"
            >
               <option value="Supplies">Daily Supplies</option>
               <option value="Salary">Staff Salary</option>
               <option value="Utility">Internet / Utility</option>
               <option value="Repairs">Repairs & Maintenance</option>
               <option value="Other">Other</option>
            </select>
         </div>
      </div>

      <SubmitButton />
    </form>
  );
}
