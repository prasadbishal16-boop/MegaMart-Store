"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, User, Heart, Bell, LogOut, Package, Settings, Heart as HeartIcon } from "lucide-react";
import { categories } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { CartSidebar } from "./CartSidebar";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const [query, setQuery] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [localAuthLoading, setLocalAuthLoading] = useState(false);

  const { getTotalItems, toggleCart } = useCartStore();
  const { user, login, signup, logout, loading: authLoading } = useAuth();
  const router = useRouter();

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

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLocalAuthLoading(true);

    try {
      if (authMode === "login") {
        await login(formData.email, formData.password);
      } else {
        await signup(formData.name, formData.email, formData.password);
      }
      setShowAuthModal(false);
      setFormData({ name: "", email: "", password: "" });
    } catch (error: any) {
      setAuthError(error.message || "Something went wrong");
    } finally {
      setLocalAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setShowUserMenu(false);
  };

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
            {user ? (
              <span>Welcome, {user.name}</span>
            ) : (
              <span>New User? <Link href="#" className="underline font-medium hover:text-flipkart-yellow" onClick={(e) => { e.preventDefault(); setAuthMode("signup"); setShowAuthModal(true); }}>Register</Link></span>
            )}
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
            {/* User Menu */}
            <div className="relative">
              <button
                className="flex items-center gap-1 text-sm font-medium text-flipkart-dark hover:text-flipkart-blue"
                onClick={() => {
                  if (authLoading || localAuthLoading) return;
                  if (user) setShowUserMenu(!showUserMenu);
                  else { setAuthMode("login"); setShowAuthModal(true); }
                }}
              >
                <User className="w-4 h-4" />
                <span>{user ? user.name?.split(" ")[0] : "Login"}</span>
              </button>

              {/* User Dropdown */}
              {user && showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-flipkart-border py-2 z-50 animate-fade-in">
                  <div className="px-4 py-2 border-b border-flipkart-border">
                    <p className="font-medium text-sm">{user.name}</p>
                    <p className="text-xs text-flipkart-text-light truncate">{user.email}</p>
                  </div>
                  <Link href="/account" className="block px-4 py-2 text-sm hover:bg-flipkart-gray" onClick={() => setShowUserMenu(false)}>
                    <HeartIcon className="w-4 h-4 inline mr-2" /> Wishlist
                  </Link>
                  <Link href="/orders" className="block px-4 py-2 text-sm hover:bg-flipkart-gray" onClick={() => setShowUserMenu(false)}>
                    <Package className="w-4 h-4 inline mr-2" /> My Orders
                  </Link>
                  <Link href="/account" className="block px-4 py-2 text-sm hover:bg-flipkart-gray" onClick={() => setShowUserMenu(false)}>
                    <Settings className="w-4 h-4 inline mr-2" /> Account Settings
                  </Link>
                  <hr className="my-1 border-flipkart-border" />
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-flipkart-error hover:bg-flipkart-gray flex items-center gap-2">
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              )}
            </div>

            {/* Cart */}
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

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fade-in">
          <div className="bg-white rounded-lg w-full max-w-md mx-4 animate-slide-up">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">{authMode === "login" ? "Login" : "Create Account"}</h2>
                <button onClick={() => setShowAuthModal(false)} className="text-flipkart-text-light hover:text-flipkart-text">
                  ✕
                </button>
              </div>

              {authError && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">{authError}</div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === "signup" && (
                  <div>
                    <label className="block text-sm font-medium mb-1">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                    placeholder="Email Address"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                    placeholder="Password (min 6 characters)"
                    required
                    minLength={6}
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full" disabled={authLoading || localAuthLoading}>
                  {(authLoading || localAuthLoading) ? "Please wait..." : authMode === "login" ? "Login" : "Create Account"}
                </Button>
              </form>

              <p className="text-center text-sm text-flipkart-text-light mt-6">
                {authMode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                <button
                  type="button"
                  onClick={() => { setAuthMode(authMode === "login" ? "signup" : "login"); setAuthError(""); }}
                  className="text-flipkart-blue font-medium hover:underline"
                >
                  {authMode === "login" ? "Create Account" : "Login"}
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

      <CartSidebar />
    </header>
  );
}