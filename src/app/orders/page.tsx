"use client";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Package, Truck, RotateCcw, Star, Clock, CheckCircle, XCircle, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  PENDING: { label: "Pending", color: "bg-yellow-100 text-yellow-800", icon: Clock },
  CONFIRMED: { label: "Confirmed", color: "bg-blue-100 text-blue-800", icon: CheckCircle },
  PROCESSING: { label: "Processing", color: "bg-purple-100 text-purple-800", icon: Truck },
  SHIPPED: { label: "Shipped", color: "bg-indigo-100 text-indigo-800", icon: Truck },
  DELIVERED: { label: "Delivered", color: "bg-green-100 text-green-800", icon: CheckCircle },
  CANCELLED: { label: "Cancelled", color: "bg-red-100 text-red-800", icon: XCircle },
  RETURNED: { label: "Returned", color: "bg-orange-100 text-orange-800", icon: RotateCcw },
  REFUNDED: { label: "Refunded", color: "bg-teal-100 text-teal-800", icon: RotateCcw }
};

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    if (user) fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/orders", { credentials: "include" });
      const data = await response.json();
      if (data.success) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = activeFilter === "all"
    ? orders
    : orders.filter(o => o.status === activeFilter);

  const getStatusConfig = (status: string) => {
    return statusConfig[status] || { label: status, color: "bg-gray-100 text-gray-800", icon: Package };
  };

  if (authLoading) {
    return <div className="min-h-screen bg-flipkart-gray flex items-center justify-center"><div className="animate-pulse text-flipkart-blue">Loading...</div></div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-flipkart-gray flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4 text-center">
          <h1 className="text-2xl font-bold text-flipkart-text mb-2">Login Required</h1>
          <p className="text-flipkart-text-light mb-6">Please login to view your orders</p>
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
          <h1 className="text-2xl font-bold text-flipkart-text">Your Orders</h1>
          <p className="text-flipkart-text-light mt-1">Track, return, or buy again</p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg border border-flipkart-border p-2 mb-6">
          <div className="flex flex-wrap gap-2">
            {["all", "PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "RETURNED"].map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-[2px] text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? "bg-flipkart-blue text-white"
                    : "text-flipkart-text-light hover:bg-flipkart-gray"
                }`}
              >
                {filter === "all" ? "All Orders" : getStatusConfig(filter).label}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg border border-flipkart-border p-4 animate-pulse">
                <div className="flex justify-between">
                  <div className="h-5 bg-flipkart-gray rounded w-48"></div>
                  <div className="h-5 bg-flipkart-gray rounded w-24"></div>
                </div>
                <div className="h-4 bg-flipkart-gray rounded w-64 mt-2"></div>
                <div className="h-4 bg-flipkart-gray rounded w-48 mt-1"></div>
              </div>
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg border border-flipkart-border p-12 text-center">
            <Package className="w-16 h-16 mx-auto mb-4 text-flipkart-border" />
            <h3 className="text-lg font-medium text-flipkart-text mb-2">
              {activeFilter === "all" ? "No orders yet" : `No ${getStatusConfig(activeFilter).label.toLowerCase()} orders`}
            </h3>
            <p className="text-flipkart-text-light mb-6">
              {activeFilter === "all"
                ? "When you place your first order, it will appear here."
                : "Try changing the filter to see more orders."}
            </p>
            {activeFilter === "all" && (
              <Link href="/products" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90">
                <span>Start Shopping</span>
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map(order => {
              const StatusConfig = getStatusConfig(order.status);
              const itemCount = order.items.reduce((sum: number, item: any) => sum + item.quantity, 0);

              return (
                <div key={order.id} className="bg-white rounded-lg border border-flipkart-border overflow-hidden">
                  {/* Order Header */}
                  <div className="p-4 border-b border-flipkart-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-flipkart-text-light">Order ID</span>
                        <span className="font-mono font-medium text-flipkart-text">{order.id}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-flipkart-text-light">Placed on</span>
                        <span className="text-sm font-medium text-flipkart-text">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-flipkart-text-light">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
                        <span className="text-flipkart-text-light">•</span>
                        <span className="font-bold text-flipkart-dark">{formatPrice(order.totalAmount)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${StatusConfig.color}`}>
                        <StatusConfig.icon className="w-3 h-3" />
                        {StatusConfig.label}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className={`overflow-hidden transition-all duration-300 ${expandedOrder === order.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="p-4 space-y-3 border-b border-flipkart-border">
                      {order.items.map((item: any, index: number) => (
                        <div key={index} className="flex gap-4 p-3 bg-flipkart-gray/30 rounded-lg">
                          <Link href={`/products/${item.product.id}`} className="flex-shrink-0">
                            <div className="w-16 h-16 bg-white rounded-[4px] overflow-hidden flex items-center justify-center">
                              <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-contain p-1" />
                            </div>
                          </Link>
                          <div className="flex-1 min-w-0">
                            <Link href={`/products/${item.product.id}`} className="block">
                              <h4 className="font-medium text-sm text-flipkart-text line-clamp-2 hover:text-flipkart-blue">{item.product.name}</h4>
                            </Link>
                            <p className="text-xs text-flipkart-text-light mt-1">{item.product.brand}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <span className="text-sm font-bold text-flipkart-dark">{formatPrice(item.price)}</span>
                              <span className="text-xs text-flipkart-text-light line-through">{formatPrice(item.originalPrice)}</span>
                              <span className="text-xs font-medium text-flipkart-text-light">Qty: {item.quantity}</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className="font-bold text-flipkart-dark">{formatPrice(item.price * item.quantity)}</span>
                            <Link href={`/products/${item.product.id}`} className="text-xs text-flipkart-blue hover:underline flex items-center gap-1">
                              <ArrowRight className="w-3 h-3" />
                              View
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Actions */}
                    <div className="p-4 flex flex-wrap gap-3">
                      {order.status === "DELIVERED" && (
                        <>
                          <Button variant="tertiary" size="sm" onClick={() => router.push(`/products/${order.items[0]?.product.id}`)}>
                            <RotateCcw className="w-4 h-4 mr-1" />
                            Buy Again
                          </Button>
                          <Button variant="secondary" size="sm" onClick={() => router.push(`/orders/${order.id}/return`)}>
                            <RotateCcw className="w-4 h-4 mr-1" />
                            Return / Replace
                          </Button>
                          <Button variant="tertiary" size="sm">
                            <Star className="w-4 h-4 mr-1" />
                            Write Review
                          </Button>
                        </>
                      )}
                      {["CONFIRMED", "PROCESSING"].includes(order.status) && (
                        <Button variant="secondary" size="sm" disabled>
                          <XCircle className="w-4 h-4 mr-1" />
                          Cancel Order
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
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-center gap-2">
          <button className="px-4 py-2 border border-flipkart-border rounded-[2px] text-sm hover:bg-flipkart-gray">Previous</button>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(n => (
              <button key={n} className="w-10 h-10 border border-flipkart-border rounded-[2px] text-sm hover:bg-flipkart-gray">{n}</button>
            ))}
          </div>
          <button className="px-4 py-2 border border-flipkart-border rounded-[2px] text-sm hover:bg-flipkart-gray">Next</button>
        </div>
      </div>
    </div>
  );
}