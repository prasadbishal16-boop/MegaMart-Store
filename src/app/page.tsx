import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import prisma from "@/lib/prisma"; // Neon DB connection

// Mock data fallback when database is unavailable
const mockProducts = [
  {
    id: "1",
    name: "Apple iPhone 15 Pro Max 256GB Natural Titanium",
    description: "Latest iPhone with A17 Pro chip",
    price: 159900,
    originalPrice: 169900,
    discount: 6,
    images: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80"],
    category: "Mobiles",
    subCategory: "Smartphones",
    brand: "Apple",
    rating: 4.8,
    reviewCount: 12450,
    inStock: true,
    specs: { "Display": "6.7\" Super Retina XDR", "Chip": "A17 Pro", "Storage": "256GB" }
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra 512GB Titanium Gray",
    description: "Galaxy AI, 200MP Camera, S Pen",
    price: 129999,
    originalPrice: 139999,
    discount: 7,
    images: ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80"],
    category: "Mobiles",
    subCategory: "Smartphones",
    brand: "Samsung",
    rating: 4.7,
    reviewCount: 8930,
    inStock: true,
    specs: { "Display": "6.8\" Dynamic AMOLED 2X", "Chip": "Snapdragon 8 Gen 3", "Storage": "512GB" }
  },
  {
    id: "3",
    name: "Sony WH-1000XM5 Wireless Headphones",
    description: "Industry-leading noise cancellation",
    price: 29990,
    originalPrice: 34990,
    discount: 14,
    images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80"],
    category: "Electronics",
    subCategory: "Audio",
    brand: "Sony",
    rating: 4.9,
    reviewCount: 15670,
    inStock: true,
    specs: { "Driver": "30mm", "Battery": "30 hours", "Bluetooth": "5.2" }
  },
  {
    id: "4",
    name: "MacBook Air M3 13\" 16GB/512GB Midnight",
    description: "M3 chip, 18hr battery, fanless",
    price: 114900,
    originalPrice: 124900,
    discount: 8,
    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80"],
    category: "Electronics",
    subCategory: "Laptops",
    brand: "Apple",
    rating: 4.8,
    reviewCount: 4320,
    inStock: true,
    specs: { "Chip": "Apple M3", "RAM": "16GB", "Storage": "512GB SSD" }
  },
  {
    id: "5",
    name: "Nike Air Max 270 React Running Shoes",
    description: "Max Air heel, React foam",
    price: 8995,
    originalPrice: 12995,
    discount: 31,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80"],
    category: "Fashion",
    subCategory: "Footwear",
    brand: "Nike",
    rating: 4.6,
    reviewCount: 12340,
    inStock: true,
    specs: { "Type": "Running", "Cushioning": "Max Air + React", "Upper": "Mesh" }
  },
  {
    id: "6",
    name: "LG 55\" 4K OLED Smart TV OLED55C3",
    description: "α9 AI Processor Gen6, Dolby Vision",
    price: 139990,
    originalPrice: 169990,
    discount: 18,
    images: ["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&q=80"],
    category: "Electronics",
    subCategory: "TVs",
    brand: "LG",
    rating: 4.7,
    reviewCount: 3450,
    inStock: true,
    specs: { "Display": "55\" 4K OLED", "Processor": "α9 Gen6", "Refresh": "120Hz" }
  },
  {
    id: "7",
    name: "Samsung 7kg Front Load Washing Machine",
    description: "Eco Bubble, AI Control, Hygiene Steam",
    price: 24990,
    originalPrice: 31990,
    discount: 22,
    images: ["https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500&q=80"],
    category: "Home",
    subCategory: "Appliances",
    brand: "Samsung",
    rating: 4.5,
    reviewCount: 5670,
    inStock: true,
    specs: { "Capacity": "7kg", "Type": "Front Load", "Spin": "1200 RPM" }
  },
  {
    id: "8",
    name: "boAt Rockerz 550 Wireless Headphones",
    description: "50mm drivers, 20hr playback",
    price: 1499,
    originalPrice: 3990,
    discount: 62,
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"],
    category: "Electronics",
    subCategory: "Audio",
    brand: "boAt",
    rating: 4.3,
    reviewCount: 45670,
    inStock: true,
    specs: { "Driver": "50mm", "Battery": "20 hours", "Bluetooth": "v5.0" }
  }
];

export default async function Home() {
  // 1. Try fetching from Neon DB with error handling
  let products: any[] = [];
  let dbError = false;

  try {
    products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20
    });
  } catch (error) {
    console.warn("Neon DB unavailable, using mock data:", error);
    dbError = true;
    products = mockProducts;
  }

  const displayProducts = products.length > 0 ? products : mockProducts;

  return (
    <div className="min-h-screen bg-flipkart-gray">
      <Navbar />

      <main className="max-w-[1248px] mx-auto p-4">
        {/* Banner */}
        <div className="w-full h-[280px] bg-white mb-4 shadow-sm flex items-center justify-center overflow-hidden">
           <img src="https://placehold.co/1200x280/2874F0/white?text=MegaMart+Grand+Sale+Live!" alt="Banner" className="w-full h-full object-cover" />
        </div>

        {/* DB Status Indicator */}
        {dbError && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2 text-yellow-800 text-sm">
            <span className="font-medium">⚠ Database unavailable</span> - Showing demo products. Connect Neon DB to see real data.
          </div>
        )}

        {/* Product Grid */}
        <div className="bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b pb-3">
            <h2 className="text-xl font-bold">{dbError ? "Featured Products (Demo)" : "Top Deals from Neon Database"}</h2>
            <button className="bg-flipkart-blue text-white text-sm font-bold px-5 py-2 rounded-sm shadow-sm">VIEW ALL</button>
          </div>

          {displayProducts.length === 0 ? (
            <div className="text-center py-10">No products found!</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {displayProducts.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}