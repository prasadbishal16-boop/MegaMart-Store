"use client";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingBag, Heart } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";

interface ProductCardProps {
  product: any;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ ...product, quantity: 1 });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <Link
      href={`/products/${product.id}`}
      className="bg-white rounded-[4px] shadow-flipkart hover:shadow-flipkart-hover transition-all duration-300 p-3 flex flex-col justify-between h-full border border-flipkart-border/60 cursor-pointer block group"
    >
      {/* Image */}
      <div className="relative aspect-square w-full mb-3 bg-flipkart-gray rounded-[2px] overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
          sizes="200px"
        />
        {product.discount > 0 && (
          <span className="absolute top-1 left-1 bg-flipkart-error text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[2px]">
            {product.discount}% OFF
          </span>
        )}
        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className="absolute top-1 right-1 p-1.5 rounded-full bg-white/90 backdrop-blur-sm shadow-sm text-flipkart-text hover:text-flipkart-error transition-colors"
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-4 h-4 ${inWishlist ? "fill-current text-flipkart-error" : ""}`}
          />
        </button>
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-flipkart-text-light font-semibold uppercase">{product.brand}</p>
          <h3 className="text-sm font-medium text-flipkart-text line-clamp-2 mt-0.5 h-10">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-1.5 mb-2">
            <span className="flex items-center gap-0.5 bg-flipkart-success text-white text-[11px] font-bold px-1.5 py-0.5 rounded-[3px]">
              {product.rating} <Star className="w-2.5 h-2.5 fill-current" />
            </span>
            <span className="text-xs text-flipkart-text-light">({product.reviewCount})</span>
          </div>
        </div>

        {/* Pricing & Button */}
        <div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-base font-bold text-flipkart-dark">{formatPrice(product.price)}</span>
            <span className="text-xs text-flipkart-text-light line-through">{formatPrice(product.originalPrice)}</span>
          </div>

          <Button onClick={handleAddToCart} variant="secondary" size="sm" className="w-full text-xs">
            <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
          </Button>
        </div>
      </div>
    </Link>
  );
}