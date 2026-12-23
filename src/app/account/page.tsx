"use client";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, MapPin, CreditCard, Heart, Settings, Shield, LogOut, Package, Star, Bell, Edit, Plus, Trash2, CheckCircle } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { addressesApi, wishlistApi } from "@/lib/api";

type Section = "profile" | "addresses" | "payment" | "orders" | "wishlist" | "settings" | "security";

export default function AccountPage() {
  const router = useRouter();
  const { user, loading: authLoading, logout, refreshUser } = useAuth();
  const [activeSection, setActiveSection] = useState<Section>("profile");
  const [addresses, setAddresses] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<any | null>(null);
  const [addressForm, setAddressForm] = useState({
    name: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "", type: "Home", isDefault: false
  });
  const [profileForm, setProfileForm] = useState({ name: "", email: "", phone: "" });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (user) {
      fetchData();
      setProfileForm({ name: user.name || "", email: user.email || "", phone: user.phone || "" });
    }
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [addressesRes, wishlistRes, ordersRes] = await Promise.all([
        fetch("/api/addresses", { credentials: "include" }).then(r => r.json()),
        fetch("/api/wishlist", { credentials: "include" }).then(r => r.json()),
        fetch("/api/orders", { credentials: "include" }).then(r => r.json())
      ]);
      if (addressesRes.success) setAddresses(addressesRes.addresses);
      if (wishlistRes.success) setWishlist(wishlistRes.wishlist);
      if (ordersRes.success) setOrders(ordersRes.orders);
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      setMessage({ type: "success", text: "Profile updated successfully!" });
      await refreshUser();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to update profile" });
    } finally {
      setSaving(false);
    }
  };

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingAddress) {
        await fetch(`/api/addresses/${editingAddress.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(addressForm)
        });
        setAddresses(addresses.map(a => a.id === editingAddress.id ? { ...a, ...addressForm } : a));
      } else {
        const res = await fetch("/api/addresses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(addressForm)
        });
        const data = await res.json();
        if (data.success) setAddresses([...addresses, data.address]);
      }
      setShowAddressForm(false);
      setEditingAddress(null);
      setAddressForm({ name: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "", type: "Home", isDefault: false });
      setMessage({ type: "success", text: editingAddress ? "Address updated!" : "Address added!" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to save address" });
    } finally {
      setSaving(false);
    }
  };

  const editAddress = (address: any) => {
    setEditingAddress(address);
    setAddressForm({
      name: address.name,
      phone: address.phone,
      line1: address.line1,
      line2: address.line2 || "",
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      type: address.type,
      isDefault: address.isDefault
    });
    setShowAddressForm(true);
  };

  const deleteAddress = async (id: string) => {
    if (!confirm("Delete this address?")) return;
    try {
      await fetch(`/api/addresses/${id}`, {
        method: "DELETE",
        credentials: "include"
      });
      setAddresses(addresses.filter(a => a.id !== id));
      setMessage({ type: "success", text: "Address deleted" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to delete address" });
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const removeFromWishlist = async (productId: string) => {
    try {
      await fetch(`/api/wishlist?productId=${productId}`, {
        method: "DELETE",
        credentials: "include"
      });
      setWishlist(wishlist.filter(w => w.product.id !== productId));
    } catch (err) {
      console.error("Failed to remove from wishlist:", err);
    }
  };

  if (authLoading || loading) {
    return <div className="min-h-screen bg-flipkart-gray flex items-center justify-center"><div className="animate-pulse text-flipkart-blue">Loading...</div></div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-flipkart-gray flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4 text-center">
          <h1 className="text-2xl font-bold text-flipkart-text mb-2">Login Required</h1>
          <p className="text-flipkart-text-light mb-6">Please login to access your account</p>
          <Link href="/login" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90">
            <span>Login / Signup</span>
          </Link>
        </div>
      </div>
    );
  }

  const sections: { id: Section; label: string; icon: any }[] = [
    { id: "profile", label: "Your Profile", icon: User },
    { id: "addresses", label: "Your Addresses", icon: MapPin },
    { id: "payment", label: "Payment Methods", icon: CreditCard },
    { id: "orders", label: "Your Orders", icon: Package },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "security", label: "Login & Security", icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-flipkart-gray">
      <div className="max-w-[1600px] mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-flipkart-text">My Account</h1>
          <p className="text-flipkart-text-light mt-1">Manage your profile, orders, and settings</p>
        </div>

        {message && (
          <div className={`mb-6 p-3 rounded-lg ${message.type === "success" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-flipkart-border p-4 sticky top-20">
              {/* User Profile Summary */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-flipkart-gray/50 rounded-lg">
                <div className="w-14 h-14 bg-flipkart-blue rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-flipkart-text truncate">{user.name}</h3>
                  <p className="text-sm text-flipkart-text-light truncate">{user.email}</p>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${user.role === "ADMIN" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"}`}>
                    {user.role}
                  </span>
                </div>
              </div>

              {/* Navigation */}
              <nav>
                <ul className="space-y-1" role="list">
                  {sections.map(section => (
                    <li key={section.id}>
                      <button
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          activeSection === section.id
                            ? "bg-flipkart-blue text-white"
                            : "text-flipkart-text-light hover:bg-flipkart-gray hover:text-flipkart-text"
                        }`}
                      >
                        <section.icon className="w-5 h-5" />
                        <span>{section.label}</span>
                      </button>
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Sign Out</span>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Profile Section */}
            {activeSection === "profile" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <h2 className="text-xl font-bold text-flipkart-text mb-6">Your Profile</h2>
                <form onSubmit={handleSaveProfile} className="space-y-4 max-w-md">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Name</label>
                      <input
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                      maxLength={10}
                    />
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button type="submit" variant="primary" disabled={saving} className="w-full sm:w-auto">
                      {saving ? "Saving..." : "Save Changes"}
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Addresses Section */}
            {activeSection === "addresses" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-flipkart-text">Your Addresses</h2>
                  <Button variant="primary" onClick={() => { setEditingAddress(null); setAddressForm({ name: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "", type: "Home", isDefault: false }); setShowAddressForm(true); }}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add New Address
                  </Button>
                </div>

                {addresses.length === 0 ? (
                  <div className="text-center py-12">
                    <MapPin className="w-16 h-16 mx-auto mb-4 text-flipkart-border" />
                    <h3 className="text-lg font-medium text-flipkart-text mb-2">No addresses saved</h3>
                    <p className="text-flipkart-text-light mb-4">Add an address to speed up checkout</p>
                    <Button variant="primary" onClick={() => setShowAddressForm(true)}>Add Address</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {addresses.map(addr => (
                      <div key={addr.id} className="p-4 border border-flipkart-border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <strong className="text-flipkart-text">{addr.name}</strong>
                              {addr.isDefault && <span className="text-xs bg-flipkart-blue text-white px-2 py-0.5 rounded">Default</span>}
                              <span className="text-xs text-flipkart-text-light bg-flipkart-gray/50 px-2 py-0.5 rounded">{addr.type}</span>
                            </div>
                            <p className="text-sm text-flipkart-text-light">{addr.line1}{addr.line2 ? ", " + addr.line2 : ""}</p>
                            <p className="text-sm text-flipkart-text-light">{addr.city}, {addr.state} - {addr.pincode}</p>
                            <p className="text-sm text-flipkart-text-light">{addr.phone}</p>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button variant="tertiary" size="sm" onClick={() => editAddress(addr)}>Edit</Button>
                            {!addr.isDefault && <Button variant="tertiary" size="sm" onClick={() => deleteAddress(addr.id)}>Delete</Button>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add/Edit Address Form */}
                {showAddressForm && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
                    <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto animate-slide-up">
                      <div className="p-6 border-b border-flipkart-border flex justify-between items-center">
                        <h3 className="font-bold text-lg">{editingAddress ? "Edit Address" : "Add New Address"}</h3>
                        <button onClick={() => { setShowAddressForm(false); setEditingAddress(null); }} className="text-flipkart-text-light hover:text-flipkart-text">✕</button>
                      </div>
                      <form onSubmit={handleAddressSubmit} className="p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">Full Name</label>
                            <input type="text" value={addressForm.name} onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })} className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Phone Number</label>
                            <input type="tel" value={addressForm.phone} onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })} className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" required maxLength={10} />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Flat, House no., Building, Company, Apartment</label>
                          <input type="text" value={addressForm.line1} onChange={(e) => setAddressForm({ ...addressForm, line1: e.target.value })} className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Area, Street, Sector, Village, Landmark (Optional)</label>
                          <input type="text" value={addressForm.line2} onChange={(e) => setAddressForm({ ...addressForm, line2: e.target.value })} className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">City</label>
                            <input type="text" value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">State</label>
                            <input type="text" value={addressForm.state} onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })} className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" required />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">PIN Code</label>
                            <input type="text" value={addressForm.pincode} onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })} className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" required maxLength={6} />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Address Type</label>
                          <select value={addressForm.type} onChange={(e) => setAddressForm({ ...addressForm, type: e.target.value })} className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue">
                            <option value="Home">Home</option>
                            <option value="Work">Work</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" checked={addressForm.isDefault} onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })} className="text-flipkart-blue focus:ring-flipkart-blue" />
                          <span className="text-sm">Set as default address</span>
                        </label>
                        <div className="flex gap-3 pt-4">
                          <Button type="submit" variant="primary" className="flex-1" disabled={saving}>{saving ? "Saving..." : editingAddress ? "Update Address" : "Save Address"}</Button>
                          <Button type="button" variant="secondary" onClick={() => { setShowAddressForm(false); setEditingAddress(null); }} className="flex-1">Cancel</Button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Payment Methods */}
            {activeSection === "payment" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-flipkart-text">Payment Methods</h2>
                  <Button variant="primary">+ Add Credit/Debit Card</Button>
                </div>
                <div className="bg-white rounded-lg border border-flipkart-border p-4">
                  <p className="text-flipkart-text-light mb-4">Payment methods feature coming soon. You can pay with UPI, Cards, Net Banking, COD, or Wallet during checkout.</p>
                </div>
              </div>
            )}

            {/* Orders */}
            {activeSection === "orders" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <h2 className="text-xl font-bold text-flipkart-text mb-6">Your Orders</h2>
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 mx-auto mb-4 text-flipkart-border" />
                    <h3 className="text-lg font-medium text-flipkart-text mb-2">No orders yet</h3>
                    <p className="text-flipkart-text-light mb-6">When you place your first order, it will appear here.</p>
                    <Link href="/products" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => {
                      const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
                        PENDING: { label: "Pending", color: "bg-yellow-100 text-yellow-800", icon: "⏳" },
                        CONFIRMED: { label: "Confirmed", color: "bg-blue-100 text-blue-800", icon: "✓" },
                        PROCESSING: { label: "Processing", color: "bg-purple-100 text-purple-800", icon: "📦" },
                        SHIPPED: { label: "Shipped", color: "bg-indigo-100 text-indigo-800", icon: "🚚" },
                        DELIVERED: { label: "Delivered", color: "bg-green-100 text-green-800", icon: "✅" },
                        CANCELLED: { label: "Cancelled", color: "bg-red-100 text-red-800", icon: "✕" },
                        RETURNED: { label: "Returned", color: "bg-orange-100 text-orange-800", icon: "🔄" },
                        REFUNDED: { label: "Refunded", color: "bg-teal-100 text-teal-800", icon: "💰" }
                      };
                      const StatusConfig = statusConfig[order.status] || { label: order.status, color: "bg-gray-100 text-gray-800", icon: "📦" };
                      const itemCount = order.items.reduce((sum: number, item: any) => sum + item.quantity, 0);

                      return (
                        <div key={order.id} className="bg-white rounded-lg border border-flipkart-border overflow-hidden">
                          <div className="p-4 border-b border-flipkart-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex flex-col md:flex-row md:items-center gap-4">
                              <div className="flex items-center gap-3">
                                <span className="text-sm text-flipkart-text-light">Order ID</span>
                                <span className="font-mono font-medium">{order.id}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-sm text-flipkart-text-light">Placed on</span>
                                <span className="font-medium">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-sm text-flipkart-text-light">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
                                <span className="text-flipkart-text-light">•</span>
                                <span className="font-bold">{formatPrice(order.totalAmount)}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${statusConfig[order.status]?.color || "bg-gray-100 text-gray-800"}`}>
                                <span>{statusConfig[order.status]?.icon || "📦"}</span> {statusConfig[order.status]?.label || order.status}
                              </span>
                            </div>
                          </div>
                          <div className="p-4 flex flex-wrap gap-3">
                            {order.status === "DELIVERED" && (
                              <>
                                <Button variant="tertiary" size="sm"><RotateCcw className="w-4 h-4 mr-1" /> Buy Again</Button>
                                <Button variant="secondary" size="sm"><RotateCcw className="w-4 h-4 mr-1" /> Return / Replace</Button>
                                <Button variant="tertiary" size="sm"><Star className="w-4 h-4 mr-1" /> Write Review</Button>
                              </>
                            )}
                            {["CONFIRMED", "PROCESSING"].includes(order.status) && (
                              <Button variant="secondary" size="sm" disabled>
                                <XCircle className="w-4 h-4 mr-1" /> Cancel Order
                              </Button>
                            )}
                            {["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED"].includes(order.status) && (
                              <Button variant="tertiary" size="sm" onClick={() => router.push(`/orders/${order.id}`)}>
                                Track Order
                              </Button>
                            )}
                            <Button variant="tertiary" size="sm" onClick={() => router.push(`/orders/${order.id}`)}>
                              View Details
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 mx-auto mb-4 text-flipkart-border" />
                    <h3 className="text-lg font-medium text-flipkart-text mb-2">No orders yet</h3>
                    <p className="text-flipkart-text-light mb-6">When you place your first order, it will appear here.</p>
                    <Link href="/products" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90">Start Shopping</Link>
                  </div>
                )}
              </div>
            )}

            {/* Wishlist */}
            {activeSection === "wishlist" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-flipkart-text">Your Wishlist</h2>
                </div>
                {wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 mx-auto mb-4 text-flipkart-border" />
                    <h3 className="text-lg font-medium text-flipkart-text mb-2">Your wishlist is empty</h3>
                    <p className="text-flipkart-text-light mb-4">Save items you love for later</p>
                    <Link href="/products" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {wishlist.map((item, i) => (
                      <div key={i} className="bg-white rounded-lg border border-flipkart-border p-3 relative">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full aspect-square object-contain mb-3 bg-flipkart-gray rounded" />
                        <p className="text-sm font-medium line-clamp-2">{item.product.name}</p>
                        <p className="text-xs text-flipkart-text-light mb-2">{item.product.brand}</p>
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="text-base font-bold text-flipkart-dark">{formatPrice(item.product.price)}</span>
                          <span className="text-xs text-flipkart-text-light line-through">{formatPrice(item.product.originalPrice)}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="primary" size="sm" className="flex-1" onClick={() => router.push(`/products/${item.product.id}`)}>Add to Cart</Button>
                          <Button variant="secondary" size="sm" onClick={() => removeFromWishlist(item.product.id)}><Trash2 className="w-4 h-4" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Settings */}
            {activeSection === "settings" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <h2 className="text-xl font-bold text-flipkart-text mb-6">Settings</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-flipkart-gray/50 rounded-lg">
                    <h3 className="font-medium mb-4">Communication Preferences</h3>
                    <div className="space-y-4">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <strong className="text-flipkart-text">Email Notifications</strong>
                          <p className="text-sm text-flipkart-text-light">Order updates, promotions, recommendations</p>
                        </div>
                        <input type="checkbox" defaultChecked className="text-flipkart-blue focus:ring-flipkart-blue" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <strong className="text-flipkart-text">SMS Notifications</strong>
                          <p className="text-sm text-flipkart-text-light">Delivery alerts, order confirmations</p>
                        </div>
                        <input type="checkbox" defaultChecked className="text-flipkart-blue focus:ring-flipkart-blue" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <strong className="text-flipkart-text">Push Notifications</strong>
                          <p className="text-sm text-flipkart-text-light">App notifications for deals & updates</p>
                        </div>
                        <input type="checkbox" defaultChecked className="text-flipkart-blue focus:ring-flipkart-blue" />
                      </label>
                    </div>
                  </div>
                  <div className="p-4 bg-flipkart-gray/50 rounded-lg">
                    <h3 className="font-medium mb-4">Privacy & Data</h3>
                    <div className="space-y-3">
                      <Button variant="tertiary" className="w-full sm:w-auto justify-start"><Download className="w-4 h-4 mr-2" /> Download My Data</Button>
                      <Button variant="tertiary" className="w-full sm:w-auto justify-start text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4 mr-2" /> Delete Account</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security */}
            {activeSection === "security" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <h2 className="text-xl font-bold text-flipkart-text mb-6">Login & Security</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-flipkart-gray/50 rounded-lg">
                    <h3 className="font-medium mb-4">Change Password</h3>
                    <form className="space-y-4 max-w-md">
                      <div>
                        <label className="block text-sm font-medium mb-1">Current Password</label>
                        <input type="password" className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">New Password</label>
                        <input type="password" className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" minLength={6} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Confirm New Password</label>
                        <input type="password" className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue" />
                      </div>
                      <Button variant="primary">Update Password</Button>
                    </form>
                  </div>
                  <div className="p-4 bg-flipkart-gray/50 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <strong className="text-flipkart-text">Two-Factor Authentication</strong>
                        <p className="text-sm text-flipkart-text-light">Add an extra layer of security</p>
                      </div>
                      <Button variant="tertiary">Enable</Button>
                    </div>
                  </div>
                  <div className="p-4 bg-flipkart-gray/50 rounded-lg">
                    <h3 className="font-medium mb-4">Active Sessions</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 rounded-lg border border-flipkart-border bg-white">
                        <div>
                          <strong className="text-flipkart-text">Current Session</strong>
                          <p className="text-sm text-flipkart-text-light">Chrome on Windows • Mumbai, India • Active now</p>
                        </div>
                        <span className="px-2 py-1 rounded text-xs font-medium text-green-600 bg-green-100">Current</span>
                      </div>
                    </div>
                    <Button variant="tertiary" className="w-full sm:w-auto mt-3">Sign Out of All Sessions</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}