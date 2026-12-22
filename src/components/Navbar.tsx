"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, User, Heart, Bell } from "lucide-react";
import { categories } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { CartSidebar } from "./CartSidebar";

export function Navbar() {
  const [query, setQuery] = useState("");
  const [isMounted, setIsMounted] = useState(false); // To prevent hydration error
  const { getTotalItems, toggleCart } = useCartStore();
  const router = useRouter();

  // Wait until mounted on client
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/products?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const totalItems = isMounted ? getTotalItems() : 0;

  return (
    <header className="bg-white sticky top-0 z-50 shadow-flipkart border-b border-flipkart-border">
      {/* Top bar */}
      <div className="bg-flipkart-dark text-white py-1 px-4 hidden md:block">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Bell className="w-3 h-3" /> Notifications</span>
            <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> Wishlist</span>
            <span>Sell on MegaMart</span>
          </div>
          <div>
            <span>New User? <Link href="#" className="underline font-medium hover:text-flipkart-yellow">Register</Link></span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <nav className="bg-white px-4 py-3">
        <div className="max-w-[1600px] mx-auto flex items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-flipkart-blue rounded flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-extrabold text-flipkart-blue">MegaMart</span>
            <span className="text-xs font-bold text-flipkart-yellow bg-flipkart-blue px-1 rounded">Store</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl flex relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-text-light w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for Products, Brands and More"
              className="w-full h-10 pl-10 pr-4 bg-flipkart-gray border-0 rounded-[2px] text-sm text-flipkart-text focus:outline-none focus:ring-2 focus:ring-flipkart-blue focus:bg-white"
            />
            <Button type="submit" variant="primary" size="md" className="ml-1 rounded-[2px] h-10 px-4">
              Search
            </Button>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-4 shrink-0">
            <button className="flex items-center gap-1 text-sm font-medium text-flipkart-dark hover:text-flipkart-blue">
              <User className="w-4 h-4" /> Login
            </button>
            <button onClick={toggleCart} className="relative flex flex-col items-center text-xs text-flipkart-text hover:text-flipkart-blue">
              <ShoppingBag className="w-6 h-6" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-flipkart-error text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>
      <CartSidebar />
    </header>
  );
}