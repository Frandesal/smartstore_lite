"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

// ─── Get All Products (Admin View) ───────────────────────
export async function getAdminProducts() {
  try {
    return await db.product.findMany({
      orderBy: [{ category: "asc" }, { name: "asc" }],
    });
  } catch (error) {
    console.error("[GET_ADMIN_PRODUCTS_ERROR]", error);
    return [];
  }
}

// ─── Create Product ──────────────────────────────────────
export async function createProductAction(formData: FormData) {
  const name = formData.get("name") as string;
  const priceStr = formData.get("price") as string;
  const category = formData.get("category") as string;
  const imageUrl = (formData.get("imageUrl") as string) || null;
  const stockLevelStr = formData.get("stockLevel") as string;

  if (!name || !priceStr || !category) {
    return { success: false, error: "Name, price, and category are required." };
  }

  const price = parseFloat(priceStr);
  if (isNaN(price) || price < 0) {
    return { success: false, error: "Price must be a valid positive number." };
  }

  const stockLevel = parseInt(stockLevelStr || "0", 10);
  if (isNaN(stockLevel) || stockLevel < 0) {
    return { success: false, error: "Stock level must be a valid non-negative integer." };
  }

  try {
    await db.product.create({
      data: { name, price, category, imageUrl, isActive: true, stockLevel },
    });

    revalidatePath("/inventory");
    revalidatePath("/");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("[CREATE_PRODUCT_ERROR]", error);
    return { success: false, error: "Failed to create product." };
  }
}

// ─── Toggle Product Status ───────────────────────────────
export async function toggleProductStatus(productId: string, currentStatus: boolean) {
  try {
    await db.product.update({
      where: { id: productId },
      data: { isActive: !currentStatus },
    });

    revalidatePath("/inventory");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("[TOGGLE_PRODUCT_STATUS_ERROR]", error);
    return { success: false, error: "Failed to update status." };
  }
}

// ─── Adjust Stock Level ──────────────────────────────────
export async function adjustStockAction(productId: string, delta: number) {
  try {
    const product = await db.product.findUnique({ where: { id: productId } });
    if (!product) return { success: false, error: "Product not found." };

    const newLevel = Math.max(0, product.stockLevel + delta);
    await db.product.update({
      where: { id: productId },
      data: { stockLevel: newLevel },
    });

    revalidatePath("/inventory");
    revalidatePath("/");
    revalidatePath("/dashboard");
    return { success: true, newLevel };
  } catch (error) {
    console.error("[ADJUST_STOCK_ERROR]", error);
    return { success: false, error: "Failed to adjust stock." };
  }
}

// ─── Delete Product ──────────────────────────────────────
export async function deleteProductAction(productId: string) {
  try {
    // Check if this product has any order history — preserve receipt data
    const orderCount = await db.orderItem.count({ where: { productId } });

    if (orderCount > 0) {
      // Soft-delete: deactivate so historical receipts remain intact
      await db.product.update({
        where: { id: productId },
        data: { isActive: false },
      });
      revalidatePath("/inventory");
      revalidatePath("/");
      revalidatePath("/dashboard");
      return {
        success: true,
        softDeleted: true,
        message: `Product deactivated — it has ${orderCount} order record(s) and has been hidden from the POS.`,
      };
    }

    // Hard-delete: no order history, safe to permanently remove
    await db.product.delete({ where: { id: productId } });

    revalidatePath("/inventory");
    revalidatePath("/");
    revalidatePath("/dashboard");
    return { success: true, softDeleted: false, message: "Product permanently deleted." };
  } catch (error) {
    console.error("[DELETE_PRODUCT_ERROR]", error);
    return { success: false, error: "Failed to delete product." };
  }
}
