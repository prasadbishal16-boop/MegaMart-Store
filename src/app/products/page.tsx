"use client";
import { useSearchParams } from "next/navigation";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { useEffect, useState, Suspense } from "react";
import { Product } from "@/types";

function ProductsContent() {
  const searchParams = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  const category = searchParams.get("category");
  const searchQuery = searchParams.get("q");

  useEffect(() => {
    let result = products;

    if (category) {
      result = result.filter((p) => p.category === category);
    }

    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [category, searchQuery]);

  return (
    <div className="max-w-[1600px] mx-auto px-4 py-6">
      <h1 className="text-xl font-bold text-flipkart-dark mb-4">
        {searchQuery ? `Search Results for "${searchQuery}"` : category ? `${category.toUpperCase()}` : "All Products"}
      </h1>
      
      {filteredProducts.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-[4px] shadow-flipkart">
          <p className="text-gray-500 text-lg">No products found. Try searching for something else!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}