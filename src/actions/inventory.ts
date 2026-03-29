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
  // Make image optional
  const imageUrl = formData.get("imageUrl") as string || null;

  if (!name || !priceStr || !category) {
    return { success: false, error: "Name, price, and category are required." };
  }

  const price = parseFloat(priceStr);
  if (isNaN(price) || price < 0) {
    return { success: false, error: "Price must be a valid positive number." };
  }

  try {
    await db.product.create({
      data: {
        name,
        price,
        category,
        imageUrl,
        isActive: true,
      },
    });

    revalidatePath("/inventory");
    revalidatePath("/"); // Update the main POS screen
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
    revalidatePath("/"); // Update POS immediately
    return { success: true };
  } catch (error) {
    console.error("[TOGGLE_PRODUCT_STATUS_ERROR]", error);
    return { success: false, error: "Failed to update status." };
  }
}
