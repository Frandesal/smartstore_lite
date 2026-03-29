import { PrismaClient } from './src/generated/prisma/index.js';

const prisma = new PrismaClient();

async function main() {
  // Clear existing to avoid duplicates if run multiple times
  await prisma.product.deleteMany();
  
  await prisma.product.createMany({
    data: [
      { name: 'Espresso', price: 3.50, category: 'Beverages', imageUrl: 'https://placehold.co/200x200/png' },
      { name: 'Latte', price: 4.50, category: 'Beverages', imageUrl: 'https://placehold.co/200x200/png' },
      { name: 'Cappuccino', price: 4.00, category: 'Beverages', imageUrl: 'https://placehold.co/200x200/png' },
      { name: 'Croissant', price: 3.00, category: 'Pastries', imageUrl: 'https://placehold.co/200x200/png' },
      { name: 'Blueberry Muffin', price: 3.50, category: 'Pastries', imageUrl: 'https://placehold.co/200x200/png' },
      { name: 'Avocado Toast', price: 7.00, category: 'Food', imageUrl: 'https://placehold.co/200x200/png' },
      { name: 'Iced Coffee', price: 4.00, category: 'Beverages', imageUrl: 'https://placehold.co/200x200/png' },
      { name: 'Chocolate Chip Cookie', price: 2.50, category: 'Pastries', imageUrl: 'https://placehold.co/200x200/png' }
    ]
  });
  console.log('Database seeded with 8 placeholder products!');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
