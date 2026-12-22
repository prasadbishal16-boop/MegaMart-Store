"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { products } from "@/lib/data";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { Star, Shield, RotateCcw, Truck, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const { addItem } = useCartStore();

  useEffect(() => {
    if (id) {
      const found = products.find((p) => p.id === id);
      if (found) setProduct(found);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-[1600px] mx-auto p-12 text-center">
        <p className="text-gray-500">Loading Product Details...</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({ ...product, quantity: 1 });
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 rounded-[4px] shadow-flipkart">
        {/* Left Image Column */}
        <div className="relative aspect-square w-full max-w-[500px] mx-auto bg-flipkart-gray rounded-[4px] p-4">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain p-6"
            sizes="(max-width: 768px) 100vw, 500px"
          />
        </div>

        {/* Right Details Column */}
        <div className="space-y-4">
          <div>
            <span className="text-xs uppercase font-bold text-flipkart-text-light">{product.brand}</span>
            <h1 className="text-2xl font-bold text-flipkart-dark">{product.name}</h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-0.5 bg-flipkart-success text-white text-xs font-bold px-2 py-0.5 rounded">
              {product.rating} <Star className="w-3 h-3 fill-current" />
            </span>
            <span className="text-xs text-flipkart-text-light">({product.reviewCount} Ratings & Reviews)</span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-flipkart-dark">{formatPrice(product.price)}</span>
            <span className="text-base text-flipkart-text-light line-through">{formatPrice(product.originalPrice)}</span>
            <span className="text-sm font-bold text-flipkart-success">{product.discount}% OFF</span>
          </div>

          <p className="text-sm text-flipkart-text leading-relaxed">{product.description}</p>

          <div className="border-t border-b border-flipkart-border py-4 my-2 grid grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center gap-1 text-xs text-flipkart-text-light">
              <Truck className="w-5 h-5 text-flipkart-blue" /> Delivery tomorrow
            </div>
            <div className="flex flex-col items-center gap-1 text-xs text-flipkart-text-light">
              <RotateCcw className="w-5 h-5 text-flipkart-blue" /> 7 Days Replacement
            </div>
            <div className="flex flex-col items-center gap-1 text-xs text-flipkart-text-light">
              <Shield className="w-5 h-5 text-flipkart-blue" /> 1 Year Warranty
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button onClick={handleAddToCart} size="lg" variant="secondary" className="flex-1 rounded-[2px] h-12">
              <ShoppingBag className="w-5 h-5" /> Add to Cart
            </Button>
            <Button onClick={() => alert("Buy process initiated!")} size="lg" variant="primary" className="flex-1 rounded-[2px] h-12">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}