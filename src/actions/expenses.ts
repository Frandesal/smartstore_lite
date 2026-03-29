"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

// ─── Get Today's Expenses ────────────────────────────────
export async function getTodaysExpenses() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  try {
    const dailyRecord = await db.dailyRecord.findUnique({
      where: { date: today },
      include: {
        expenses: {
          orderBy: { createdAt: "desc" }
        }
      }
    });
    
    return {
      expenses: dailyRecord?.expenses || [],
      totalExpenses: dailyRecord?.totalExpenses || 0
    };
  } catch (error) {
    console.error("[GET_EXPENSES_ERROR]", error);
    return { expenses: [], totalExpenses: 0 };
  }
}

// ─── Add Expense Action ──────────────────────────────────
export async function addExpenseAction(formData: FormData) {
  const label = formData.get("label") as string;
  const amountStr = formData.get("amount") as string;
  const category = formData.get("category") as string;

  if (!label || !amountStr || !category) {
    return { success: false, error: "All fields are required." };
  }

  const amount = parseFloat(amountStr);
  if (isNaN(amount) || amount <= 0) {
    return { success: false, error: "Amount must be a positive number." };
  }

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get or Create Daily Record
    let dailyRecord = await db.dailyRecord.findUnique({
      where: { date: today },
    });

    if (!dailyRecord) {
      dailyRecord = await db.dailyRecord.create({
        data: { date: today },
      });
    }

    // Atomic transaction for adding expense and updating running totals
    await db.$transaction([
      db.expense.create({
        data: {
          label,
          amount,
          category,
          dailyRecordId: dailyRecord.id
        }
      }),
      db.dailyRecord.update({
        where: { id: dailyRecord.id },
        data: {
          totalExpenses: { increment: amount },
          // Net profit goes down when you spend money
          netProfit: { decrement: amount }
        }
      })
    ]);

    revalidatePath("/expenses");
    revalidatePath("/records"); // Make sure the historical ledger updates automatically too
    return { success: true };
  } catch (error) {
    console.error("[ADD_EXPENSE_ERROR]", error);
    return { success: false, error: "Failed to log expense." };
  }
}
