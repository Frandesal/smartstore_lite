"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

// ─── Get or create the singleton settings row ────────────

export async function getSettings() {
  return db.storeSettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      storeName: "SmartStore Lite",
      posTitle: "Concierge POS",
      adminPin: "123456",
      currency: "₱",
    },
  });
}

// ─── Update Store Identity ────────────────────────────────

export async function updateStoreIdentityAction(formData: FormData) {
  const storeName = (formData.get("storeName") as string)?.trim();
  const posTitle  = (formData.get("posTitle") as string)?.trim();
  const currency  = (formData.get("currency") as string)?.trim();

  if (!storeName || storeName.length < 2) {
    return { success: false, error: "Store name must be at least 2 characters." };
  }
  if (!posTitle || posTitle.length < 2) {
    return { success: false, error: "POS title must be at least 2 characters." };
  }
  if (!currency) {
    return { success: false, error: "Currency symbol is required." };
  }

  await db.storeSettings.upsert({
    where: { id: "singleton" },
    update: { storeName, posTitle, currency },
    create: { id: "singleton", storeName, posTitle, currency },
  });

  revalidatePath("/", "layout");
  revalidatePath("/settings");
  return { success: true };
}

// ─── Update Admin PIN ─────────────────────────────────────

export async function updateAdminPinAction(formData: FormData) {
  const currentPin = (formData.get("currentPin") as string)?.trim();
  const newPin     = (formData.get("newPin") as string)?.trim();
  const confirmPin = (formData.get("confirmPin") as string)?.trim();

  if (!currentPin || !newPin || !confirmPin) {
    return { success: false, error: "All PIN fields are required." };
  }

  const settings = await getSettings();

  if (currentPin !== settings.adminPin) {
    return { success: false, error: "Current PIN is incorrect." };
  }
  if (!/^\d{4,8}$/.test(newPin)) {
    return { success: false, error: "New PIN must be 4–8 digits only." };
  }
  if (newPin !== confirmPin) {
    return { success: false, error: "New PIN and confirmation do not match." };
  }
  if (newPin === currentPin) {
    return { success: false, error: "New PIN must be different from the current PIN." };
  }

  await db.storeSettings.update({
    where: { id: "singleton" },
    data: { adminPin: newPin },
  });

  revalidatePath("/settings");
  return { success: true };
}

// ─── Category CRUD ────────────────────────────────────────

const DEFAULT_CATEGORIES = [
  { name: "Drinks",  icon: "local_cafe",       sortOrder: 0 },
  { name: "Food",    icon: "bakery_dining",     sortOrder: 1 },
  { name: "Merch",   icon: "storefront",        sortOrder: 2 },
  { name: "Other",   icon: "category",          sortOrder: 3 },
];

export async function getCategories() {
  const categories = await db.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  // Auto-seed defaults if the table is completely empty
  if (categories.length === 0) {
    for (const cat of DEFAULT_CATEGORIES) {
      await db.category.upsert({
        where: { name: cat.name },
        update: {},
        create: cat,
      });
    }
    return db.category.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
  }

  return categories;
}

export async function createCategoryAction(formData: FormData) {
  const name = (formData.get("name") as string)?.trim();
  const icon = (formData.get("icon") as string)?.trim() || "category";

  if (!name || name.length < 1) {
    return { success: false, error: "Category name is required." };
  }
  if (name.length > 32) {
    return { success: false, error: "Category name must be 32 characters or fewer." };
  }

  const existing = await db.category.findUnique({ where: { name } });
  if (existing) {
    return { success: false, error: `Category "${name}" already exists.` };
  }

  const count = await db.category.count();
  await db.category.create({ data: { name, icon, sortOrder: count } });

  revalidatePath("/settings");
  revalidatePath("/inventory");
  revalidatePath("/");
  return { success: true };
}

export async function deleteCategoryAction(id: string) {
  // Guard: check if any products use this category's name
  const category = await db.category.findUnique({ where: { id } });
  if (!category) return { success: false, error: "Category not found." };

  const productCount = await db.product.count({ where: { category: category.name } });
  if (productCount > 0) {
    return {
      success: false,
      error: `Cannot delete "${category.name}" — ${productCount} product${productCount > 1 ? "s" : ""} still using it. Reassign them first.`,
    };
  }

  await db.category.delete({ where: { id } });
  revalidatePath("/settings");
  revalidatePath("/inventory");
  revalidatePath("/");
  return { success: true };
}

// ─── Rename Category ──────────────────────────────────────

export async function renameCategoryAction(id: string, newName: string) {
  const trimmed = newName.trim();

  if (!trimmed || trimmed.length < 1) {
    return { success: false, error: "Category name cannot be empty." };
  }
  if (trimmed.length > 32) {
    return { success: false, error: "Name must be 32 characters or fewer." };
  }

  const category = await db.category.findUnique({ where: { id } });
  if (!category) return { success: false, error: "Category not found." };

  const duplicate = await db.category.findUnique({ where: { name: trimmed } });
  if (duplicate && duplicate.id !== id) {
    return { success: false, error: `Category "${trimmed}" already exists.` };
  }

  // Also rename matching products so they stay in sync
  await db.product.updateMany({
    where: { category: category.name },
    data: { category: trimmed },
  });

  await db.category.update({ where: { id }, data: { name: trimmed } });

  revalidatePath("/settings");
  revalidatePath("/inventory");
  revalidatePath("/");
  return { success: true };
}
