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

export interface CheckoutPayload {
  items: CartItem[];
  customerName: string;
  paymentMethod: string;
  discountAmount: number;
  amountTendered: number | null;
  changeDue: number | null;
}

export async function checkoutAction(payload: CheckoutPayload) {
  if (!payload.items.length) {
    return { success: false, error: "Cart is empty." };
  }

  const subtotal = payload.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalAmount = Math.max(0, subtotal - payload.discountAmount);

  try {
    const dailyRecord = await getOrCreateDailyRecord();

    const order = await db.order.create({
      data: {
        customerName: payload.customerName || "Walk-in",
        subtotal,
        discountAmount: payload.discountAmount,
        totalAmount,
        paymentMethod: payload.paymentMethod,
        amountTendered: payload.amountTendered,
        changeDue: payload.changeDue,
        status: "COMPLETED",
        dailyRecordId: dailyRecord.id,
        orderItems: {
          create: payload.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            priceAtPurchase: item.price,
          })),
        },
      },
      include: { orderItems: { include: { product: true } } }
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
    revalidatePath("/records");
    return { success: true, order };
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
