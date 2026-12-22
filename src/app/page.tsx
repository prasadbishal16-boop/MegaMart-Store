import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import Image from "next/image";

export default function HomePage() {
  // Mobile, Electronics, Fashion ke limited items filter karne ke liye
  const featuredProducts = products.slice(0, 10);

  return (
    <div className="space-y-6 pb-12">
      {/* Category List Bar */}
      <div className="bg-white py-4 shadow-flipkart">
        <div className="max-w-[1600px] mx-auto px-4 flex justify-between overflow-x-auto scrollbar-hide gap-6">
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group">
              <div className="w-14 h-14 relative rounded-full overflow-hidden bg-flipkart-blue-light flex items-center justify-center p-2 group-hover:scale-105 transition">
                <Image src={cat.image} alt={cat.name} fill className="object-contain p-1" sizes="56px" />
              </div>
              <span className="text-xs font-semibold text-flipkart-text group-hover:text-flipkart-blue">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Banner Area */}
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="relative bg-gradient-to-r from-flipkart-blue to-indigo-600 rounded-[4px] h-[150px] sm:h-[260px] flex items-center justify-between p-6 sm:p-12 text-white overflow-hidden shadow-flipkart">
          <div className="space-y-2 z-10 max-w-[60%]">
            <span className="bg-flipkart-yellow text-flipkart-dark text-xs font-bold px-2 py-1 rounded">DEAL OF THE DAY</span>
            <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight">Best Offers on Top Brands!</h1>
            <p className="text-xs sm:text-sm text-gray-100 hidden sm:block">Explore mobiles, electronics, wearables and more up to 40% off.</p>
          </div>
          {/* Accent decoration */}
          <div className="absolute right-[-5%] top-[-20%] w-[300px] h-[300px] bg-white/10 rounded-full blur-2xl" />
          <div className="absolute right-[5%] bottom-[5%] w-[120px] h-[120px] bg-flipkart-yellow/20 rounded-full" />
        </div>
      </div>

      {/* Product Showcase Section */}
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="bg-white p-5 rounded-[4px] shadow-flipkart">
          <div className="flex justify-between items-center mb-5 border-b pb-3">
            <div>
              <h2 className="text-lg font-bold text-flipkart-dark">Trending Product Deals</h2>
              <p className="text-xs text-flipkart-text-light">Super deals with lowest prices of the season</p>
            </div>
          </div>
          
          {/* Responsive Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}