"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

// ─── Types ────────────────────────────────────────────────

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

// ─── Get or Create Today's Daily Record ──────────────────

async function getOrCreateDailyRecord() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existing = await db.dailyRecord.findUnique({
    where: { date: today },
  });

  if (existing) return existing;

  return db.dailyRecord.create({
    data: { date: today },
  });
}

// ─── Checkout Action ─────────────────────────────────────

export async function checkoutAction(items: CartItem[]) {
  if (!items.length) {
    return { success: false, error: "Cart is empty." };
  }

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  try {
    const dailyRecord = await getOrCreateDailyRecord();

    const order = await db.order.create({
      data: {
        totalAmount,
        status: "COMPLETED",
        dailyRecordId: dailyRecord.id,
        orderItems: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            priceAtPurchase: item.price,
          })),
        },
      },
    });

    // Update the daily record totals
    await db.dailyRecord.update({
      where: { id: dailyRecord.id },
      data: {
        totalSales: { increment: totalAmount },
        netProfit: { increment: totalAmount },
      },
    });

    revalidatePath("/");
    return { success: true, orderId: order.id };
  } catch (error) {
    console.error("[CHECKOUT_ERROR]", error);
    return { success: false, error: "Failed to process order." };
  }
}

// ─── Get All Products ────────────────────────────────────

export async function getProducts() {
  return db.product.findMany({
    where: { isActive: true },
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });
}
