"use server";

import { db } from "@/lib/db";
import { subDays, startOfDay } from "date-fns";

export async function getDashboardMetrics() {
  try {
    // 1. All Time Globals
    const globalAggregates = await db.dailyRecord.aggregate({
      _sum: {
        totalSales: true,
        totalExpenses: true,
        netProfit: true,
      }
    });

    const totalOrdersCount = await db.order.count();

    // 2. 7-Day Performance Trend
    const sevenDaysAgo = startOfDay(subDays(new Date(), 6));
    const recentRecords = await db.dailyRecord.findMany({
      where: {
        date: { gte: sevenDaysAgo }
      },
      orderBy: { date: 'asc' }
    });

    // 3. Top Sellers Database Aggregation
    // In SQLite Prisma, direct group/join logic can be constrained. 
    // We will retrieve all order items recently and tally them cleanly.
    // Fetch orderItems with their associated Product name.
    const allItems = await db.orderItem.findMany({
      include: { product: { select: { name: true, category: true, price: true } } }
    });

    const productMap = new Map<string, { name: string; category: string; quantity: number, revenue: number }>();
    
    for (const item of allItems) {
      if (item.product) {
        let existing = productMap.get(item.productId);
        if (!existing) {
           existing = {
             name: item.product.name,
             category: item.product.category,
             quantity: 0,
             revenue: 0
           };
        }
        existing.quantity += item.quantity;
        existing.revenue += (item.quantity * item.product.price);
        productMap.set(item.productId, existing);
      }
    }

    const topSellers = Array.from(productMap.values())
                            .sort((a, b) => b.revenue - a.revenue)
                            .slice(0, 5);

    return {
       globals: {
         totalSales: globalAggregates._sum.totalSales || 0,
         totalNetProfit: globalAggregates._sum.netProfit || 0,
         totalExpenses: globalAggregates._sum.totalExpenses || 0,
         totalOrders: totalOrdersCount
       },
       recentRecords,
       topSellers
    };

  } catch (error) {
    console.error("[GET_DASHBOARD_METRICS_ERROR]", error);
    return { globals: null, recentRecords: [], topSellers: [] };
  }
}
