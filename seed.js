import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Purane 404 wahi images delete karo
  await prisma.product.deleteMany();

  const products = [
    {
      name: "SAMSUNG Galaxy F15 5G (Groovy Violet, 128 GB)",
      description: "6 GB RAM | 128 GB ROM | 6000 mAh Battery. Super AMOLED Display with 90Hz Refresh Rate.",
      price: 12999,
      originalPrice: 15999,
      discount: 18,
      images: ["https://placehold.co/600x600/2874F0/FFFFFF/png?text=Samsung+Galaxy+F15"],
      category: "Mobiles",
      brand: "Samsung",
      rating: 4.2,
    },
    {
      name: "Apple iPhone 15 (Blue, 128 GB)",
      description: "Dynamic Island. 48MP Main Camera. USB-C Support. A16 Bionic Chip.",
      price: 65999,
      originalPrice: 69900,
      discount: 5,
      images: ["https://placehold.co/600x600/2874F0/FFFFFF/png?text=Apple+iPhone+15"],
      category: "Mobiles",
      brand: "Apple",
      rating: 4.6,
    },
    {
      name: "HP Laptop 15s (AMD Ryzen 3)",
      description: "8GB DDR4 RAM, 512GB SSD, Windows 11. 15.6 inch Micro-Edge Display.",
      price: 32990,
      originalPrice: 45000,
      discount: 26,
      images: ["https://placehold.co/600x600/2874F0/FFFFFF/png?text=HP+Laptop+15s"],
      category: "Laptops",
      brand: "HP",
      rating: 4.1,
    }
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log("Database Updated with Guaranteed Working Images! 🚀");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());