import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma";

const db = new PrismaClient();

const products = [
  // ── Drinks ────────────────────────────────
  { name: "Brewed Coffee", price: 60, category: "Drinks" },
  { name: "Iced Latte", price: 95, category: "Drinks" },
  { name: "Americano", price: 75, category: "Drinks" },
  { name: "Hot Chocolate", price: 85, category: "Drinks" },
  { name: "Green Tea", price: 70, category: "Drinks" },

  // ── Pastry ────────────────────────────────
  { name: "Butter Croissant", price: 55, category: "Pastry" },
  { name: "Blueberry Muffin", price: 65, category: "Pastry" },
  { name: "Cinnamon Roll", price: 70, category: "Pastry" },
  { name: "Chocolate Danish", price: 75, category: "Pastry" },

  // ── Food ──────────────────────────────────
  { name: "Club Sandwich", price: 120, category: "Food" },
  { name: "Caesar Salad", price: 110, category: "Food" },
  { name: "Pasta Carbonara", price: 135, category: "Food" },

  // ── Snacks ────────────────────────────────
  { name: "Potato Chips", price: 35, category: "Snacks" },
  { name: "Mixed Nuts", price: 50, category: "Snacks" },
  { name: "Granola Bar", price: 45, category: "Snacks" },
];

async function main() {
  console.log("🌱 Seeding SmartStore Lite database...\n");

  // Clear existing products to allow re-runs
  await db.product.deleteMany();

  for (const product of products) {
    const created = await db.product.create({ data: product });
    console.log(`  ✅ ${created.name} (${created.category}) — ₱${created.price}`);
  }

  console.log(`\n✨ Seeded ${products.length} products successfully!`);
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
