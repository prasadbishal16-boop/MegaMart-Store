"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Heart, Trash2, ShoppingBag, Share2, Filter, ChevronDown, Grid, List, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { wishlistApi } from "@/lib/api";

export default function WishlistPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("added-date");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (user) fetchWishlist();
  }, [user]);

  const fetchWishlist = async () => {
    try {
      const response = await wishlistApi.get();
      if (response.success) {
        setWishlist(response.wishlist);
      }
    } catch (err) {
      console.error("Failed to fetch wishlist:", err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId: string) => {
    try {
      await wishlistApi.remove(productId);
      setWishlist(wishlist.filter(w => w.product.id !== productId));
    } catch (err) {
      console.error("Failed to remove from wishlist:", err);
    }
  };

  const moveAllToCart = async () => {
    // Would call add to cart API for each item
    console.log("Move all to cart");
  };

  const shareWishlist = () => {
    // Share functionality
    if (navigator.share) {
      navigator.share({
        title: "My MegaMart Wishlist",
        text: "Check out my wishlist on MegaMart!",
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Wishlist link copied to clipboard!");
    }
  };

  const sortedWishlist = [...wishlist].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.product.price - b.product.price;
      case "price-high":
        return b.product.price - a.product.price;
      case "price-drop":
        const aDrop = a.product.originalPrice ? ((a.product.originalPrice - a.product.price) / a.product.originalPrice) * 100 : 0;
        const bDrop = b.product.originalPrice ? ((b.product.originalPrice - b.product.price) / b.product.originalPrice) * 100 : 0;
        return bDrop - aDrop;
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-flipkart-gray flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4 text-center">
          <h1 className="text-2xl font-bold text-flipkart-text mb-2">Login Required</h1>
          <p className="text-flipkart-text-light mb-6">Please login to view your wishlist</p>
          <Link href="/login" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90">
            <span>Login / Signup</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-flipkart-gray">
      <div className="max-w-[1600px] mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-flipkart-text">Your Wishlist</h1>
          <p className="text-flipkart-text-light mt-1">{wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved</p>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-lg border border-flipkart-border p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-flipkart-border rounded-[2px] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
              >
                <option value="added-date">Recently Added</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="price-drop">Biggest Price Drop</option>
              </select>

              <div className="flex items-center gap-1 bg-flipkart-gray rounded-[2px] p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded ${viewMode === "grid" ? "bg-white shadow-sm" : ""}`}
                  aria-label="Grid view"
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded ${viewMode === "list" ? "bg-white shadow-sm" : ""}`}
                  aria-label="List view"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={shareWishlist}>
                <Share2 className="w-4 h-4 mr-1" />
                Share
              </Button>
              <Button variant="secondary" onClick={moveAllToCart}>
                <ShoppingBag className="w-4 h-4 mr-1" />
                Move All to Cart
              </Button>
            </div>
          </div>
        </div>

        {/* Wishlist Items */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-[4px] shadow-flipkart border border-flipkart-border/60 p-3 animate-pulse">
                <div className="aspect-square bg-flipkart-gray rounded-[2px] mb-3"></div>
                <div className="h-4 bg-flipkart-gray rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-flipkart-gray rounded w-1/2 mb-2"></div>
                <div className="h-5 bg-flipkart-gray rounded w-1/4"></div>
              </div>
            ))}
          </div>
        ) : wishlist.length === 0 ? (
          <div className="bg-white rounded-lg border border-flipkart-border p-12 text-center">
            <Heart className="w-16 h-16 mx-auto mb-4 text-flipkart-border" />
            <h3 className="text-lg font-medium text-flipkart-text mb-2">Your wishlist is empty</h3>
            <p className="text-flipkart-text-light mb-4">Save items you love for later</p>
            <Link href="/products" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90">
              <span>Start Shopping</span>
            </Link>
          </div>
        ) : (
          <>
            <div className={`grid gap-4 ${viewMode === "grid"
              ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
              : "space-y-4"}`}>
              {sortedWishlist.map((item, i) => (
                <div key={i} className="bg-white rounded-lg border border-flipkart-border relative">
                  {/* Image */}
                  <div className="aspect-square bg-flipkart-gray rounded-t-lg overflow-hidden relative">
                    <Link href={`/products/${item.product.id}`}>
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-contain p-2"
                        sizes="200px"
                      />
                    </Link>
                    {item.product.discount > 0 && (
                      <span className="absolute top-2 left-2 bg-flipkart-error text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                        {item.product.discount}% OFF
                      </span>
                    )}
                    {item.product.badge && (
                      <span className="absolute top-2 right-2 bg-flipkart-blue text-white text-xs font-bold px-2 py-0.5 rounded">
                        {item.product.badge}
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        // removeFromWishlist(item.product.id);
                      }}
                      className={`absolute top-2 right-2 p-1.5 rounded-full bg-white/90 backdrop-blur-sm shadow-sm transition-colors ${
                        "fill-flipkart-error text-flipkart-error"
                      }`}
                      aria-label="Remove from wishlist"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-3">
                    <Link href={`/products/${item.product.id}`} className="block">
                      <p className="text-xs text-flipkart-text-light font-semibold uppercase">{item.product.brand}</p>
                      <h3 className="text-sm font-medium text-flipkart-text line-clamp-2 mt-0.5 mb-2 hover:text-flipkart-blue transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>

                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-base font-bold text-flipkart-dark">{formatPrice(item.product.price)}</span>
                      {item.product.originalPrice && (
                        <span className="text-xs text-flipkart-text-light line-through">{formatPrice(item.product.originalPrice)}</span>
                      )}
                      {item.product.discount > 0 && (
                        <span className="bg-flipkart-error text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                          {item.product.discount}% OFF
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex items-center gap-0.5 bg-flipkart-success text-white text-[11px] font-bold px-1.5 py-0.5 rounded-[3px]">
                        {item.product.rating} <Star className="w-2.5 h-2.5 fill-current" />
                      </span>
                      <span className="text-xs text-flipkart-text-light">({item.product.reviewCount})</span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="primary" className="flex-1" onClick={() => console.log("Add to cart")}>
                        <ShoppingBag className="w-3.5 h-3.5 mr-1" />
                        Add to Cart
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => console.log("Remove")}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Price Drop Alerts - would need separate API */}
      </div>
    </div>
  );
}

const Star = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 1.18-6.88L12 2z"/></svg>
);