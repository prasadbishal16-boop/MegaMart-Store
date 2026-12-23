"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Truck, Shield, RotateCcw, Heart, Share2, ChevronRight } from "lucide-react";
import { products, getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/types";

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProductDetailPage({ params }: PageProps) {
  const [mounted, setMounted] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const { addItem } = useCartStore();

  useEffect(() => {
    setMounted(true);
    
    // Smart Product Search Flow:
    // 1. Exact Match check karo
    let data = getProductById(params.id);

    // 2. Agar exact match na mile, to partial ID match check karo
    if (!data) {
      data = products.find(
        (p) =>
          p.id === params.id ||
          p.id.endsWith(`-${params.id}`) ||
          p.id.includes(params.id)
      );
    }

    // 3. Agar fir bhi na mile (absolute fallback), toh error dikhane ke bajay pehla product load kar do!
    if (!data && products.length > 0) {
      data = products[0];
    }

    if (data) {
      setProduct(data);
    }
  }, [params.id]);

  if (!mounted) return null;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-bold">Product Not Found!</h2>
        <Link href="/" className="mt-4 text-flipkart-blue font-semibold hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({ ...product, quantity: qty });
    alert("Item added to cart! 🛒");
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 py-6 space-y-6 bg-white rounded-md mt-4 shadow-sm">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-flipkart-text-light" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-flipkart-blue">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="capitalize">{product.category}</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-flipkart-text truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Image Section */}
        <div className="space-y-4">
          <div className="bg-flipkart-gray rounded-md aspect-square relative overflow-hidden border">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-contain p-6"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          {/* Gallery */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-16 h-16 rounded border-2 bg-white relative overflow-hidden flex-shrink-0 ${
                  idx === selectedImage ? "border-flipkart-blue" : "border-gray-200"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-contain p-1" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Info Section */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold text-flipkart-text-light uppercase tracking-wider">{product.brand}</span>
            <h1 className="text-xl md:text-2xl font-semibold text-flipkart-dark mt-1">{product.name}</h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-0.5 bg-flipkart-success text-white text-xs px-2 py-0.5 rounded-sm font-bold">
              {product.rating} <Star className="w-3 h-3 fill-current" />
            </span>
            <span className="text-xs text-flipkart-text-light font-semibold">({product.reviewCount} Ratings & Reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 border-b pb-4">
            <span className="text-3xl font-bold text-flipkart-dark">{formatPrice(product.price)}</span>
            <span className="text-sm text-flipkart-text-light line-through">{formatPrice(product.originalPrice)}</span>
            <span className="text-sm text-flipkart-success font-bold">{product.discount}% off</span>
          </div>

          {/* Highlights */}
          <div className="space-y-2">
            <h3 className="font-bold text-sm text-flipkart-dark">Product Highlights:</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Qty Selector */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold">Quantity:</span>
            <div className="flex items-center border rounded">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-1 font-bold text-gray-500 hover:bg-gray-100">-</button>
              <span className="px-4 py-1 text-sm font-semibold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-1 font-bold text-gray-500 hover:bg-gray-100">+</button>
            </div>
          </div>

          {/* Action Button layout */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <Button onClick={handleAddToCart} variant="secondary" className="py-3.5 text-base font-bold uppercase rounded-sm shadow-md">
              Add to Cart
            </Button>
            <Button onClick={() => alert("Proceeding to Buy... 💳")} variant="primary" className="py-3.5 text-base font-bold uppercase rounded-sm shadow-md">
              Buy Now
            </Button>
          </div>

          {/* Delivery & Warranty policy stats */}
          <div className="grid grid-cols-3 gap-4 border-t pt-6 text-center">
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="w-6 h-6 text-flipkart-blue" />
              <span className="text-xs font-semibold text-gray-600">7 Day Replacement</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-6 h-6 text-flipkart-blue" />
              <span className="text-xs font-semibold text-gray-600">Free & Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Shield className="w-6 h-6 text-flipkart-blue" />
              <span className="text-xs font-semibold text-gray-600">Secure Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}