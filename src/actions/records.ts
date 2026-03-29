"use server";

import { db } from "@/lib/db";

export async function getDailyRecords() {
  try {
    return await db.dailyRecord.findMany({
      orderBy: { date: "desc" },
      include: {
        _count: {
          select: { orders: true, expenses: true }
        }
      }
    });
  } catch (error) {
    console.error("[GET_DAILY_RECORDS_ERROR]", error);
    return [];
  }
}

export async function getRecordDetails(recordId: string) {
  try {
    return await db.dailyRecord.findUnique({
      where: { id: recordId },
      include: {
        orders: {
          orderBy: { createdAt: "desc" },
          include: {
            orderItems: {
              include: { product: true }
            }
          }
        },
        expenses: {
          orderBy: { createdAt: "desc" }
        }
      }
    });
  } catch (error) {
    console.error("[GET_RECORD_DETAILS_ERROR]", error);
    return null;
  }
}
