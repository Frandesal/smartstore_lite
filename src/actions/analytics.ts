"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { subDays, startOfDay } from "date-fns";

export async function getDashboardMetrics() {
  try {
    // ─── 1. All-Time Globals ─────────────────────────────
    const globalAggregates = await db.dailyRecord.aggregate({
      _sum: { totalSales: true, totalExpenses: true, netProfit: true },
    });
    const totalOrdersCount = await db.order.count();

    // ─── 2. Today's Metrics ──────────────────────────────
    const todayStart = startOfDay(new Date());
    const todayRecord = await db.dailyRecord.findUnique({
      where: { date: todayStart },
      include: { _count: { select: { orders: true } } },
    });

    const todayMetrics = {
      sales: todayRecord?.totalSales ?? 0,
      expenses: todayRecord?.totalExpenses ?? 0,
      netProfit: todayRecord?.netProfit ?? 0,
      orders: todayRecord?._count.orders ?? 0,
    };

    // ─── 3. 7-Day Performance Trend ──────────────────────
    const sevenDaysAgo = startOfDay(subDays(new Date(), 6));
    const recentRecords = await db.dailyRecord.findMany({
      where: { date: { gte: sevenDaysAgo } },
      orderBy: { date: "asc" },
    });

    // ─── 4. Top Sellers ──────────────────────────────────
    const allItems = await db.orderItem.findMany({
      include: { product: { select: { name: true, category: true, price: true } } },
    });

    const productMap = new Map<string, { name: string; category: string; quantity: number; revenue: number }>();
    for (const item of allItems) {
      if (item.product) {
        const existing = productMap.get(item.productId) ?? {
          name: item.product.name,
          category: item.product.category,
          quantity: 0,
          revenue: 0,
        };
        existing.quantity += item.quantity;
        existing.revenue += item.quantity * item.product.price;
        productMap.set(item.productId, existing);
      }
    }
    const topSellers = Array.from(productMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    // ─── 5. Category Revenue Breakdown ───────────────────
    const categoryMap = new Map<string, number>();
    for (const item of allItems) {
      if (item.product) {
        const rev = (categoryMap.get(item.product.category) ?? 0) + item.quantity * item.product.price;
        categoryMap.set(item.product.category, rev);
      }
    }
    const categoryRevenue = Array.from(categoryMap.entries())
      .map(([category, revenue]) => ({ category, revenue }))
      .sort((a, b) => b.revenue - a.revenue);

    // ─── 6. Low Stock Alerts ─────────────────────────────
    const lowStockProducts = await db.product.findMany({
      where: { isActive: true, stockLevel: { lte: 15 } },
      orderBy: { stockLevel: "asc" },
      select: { id: true, name: true, category: true, stockLevel: true },
    });

    return {
      globals: {
        totalSales: globalAggregates._sum.totalSales ?? 0,
        totalNetProfit: globalAggregates._sum.netProfit ?? 0,
        totalExpenses: globalAggregates._sum.totalExpenses ?? 0,
        totalOrders: totalOrdersCount,
      },
      todayMetrics,
      recentRecords,
      topSellers,
      categoryRevenue,
      lowStockProducts,
    };
  } catch (error) {
    console.error("[GET_DASHBOARD_METRICS_ERROR]", error);
    return {
      globals: null,
      todayMetrics: { sales: 0, expenses: 0, netProfit: 0, orders: 0 },
      recentRecords: [],
      topSellers: [],
      categoryRevenue: [],
      lowStockProducts: [],
    };
  }
}

// Keep revalidation helper for future use
export async function revalidateDashboard() {
  revalidatePath("/dashboard");
}
