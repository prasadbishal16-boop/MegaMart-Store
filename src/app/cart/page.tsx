"use client";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Minus, Plus, Trash2, Heart, Truck, RotateCcw, Shield, Star, Gift } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAuth } from "@/context/AuthContext";

export default function CartPage() {
  const router = useRouter();
  const { items, fetchCart, updateQuantity, removeItem, clearCart, getSubtotal, getTotalItems } = useCartStore();
  const { addItem: addToWishlist, isInWishlist } = useWishlistStore();
  const { user } = useAuth();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const subtotal = getSubtotal();
  const delivery = subtotal >= 499 ? 0 : 40;
  const savings = items.reduce((sum, item) => sum + (item.originalPrice - item.price) * item.quantity, 0);
  const total = subtotal + delivery;

  const handleCouponApply = async () => {
    if (!couponCode.trim()) return;
    setCouponError("");
    setCouponSuccess("");

    // Mock coupon validation
    const validCoupons: Record<string, { discount: number; type: "percent" | "flat" }> = {
      "SAVE10": { discount: 10, type: "percent" },
      "SAVE50": { discount: 50, type: "flat" },
      "WELCOME100": { discount: 100, type: "flat" },
      "FLAT200": { discount: 200, type: "flat" }
    };

    const coupon = validCoupons[couponCode.toUpperCase()];
    if (coupon) {
      setAppliedCoupon(couponCode.toUpperCase());
      setCouponSuccess(`Coupon applied! ${coupon.type === "percent" ? coupon.discount + "% off" : "₹" + coupon.discount + " off"}`);
    } else {
      setCouponError("Invalid coupon code");
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
  };

  const handleProceedToCheckout = () => {
    if (!user) {
      // The modal will show in the UI
      return;
    }
    router.push("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-flipkart-gray flex items-center justify-center">
        <div className="text-center p-10">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl font-bold text-flipkart-text mb-2">Your cart is empty</h1>
          <p className="text-flipkart-text-light mb-6">Looks like you haven't added any products yet</p>
          <Link href="/products" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90 transition-colors">
            <span>Continue Shopping</span>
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
          <h1 className="text-2xl font-bold text-flipkart-text">Shopping Cart</h1>
          <p className="text-flipkart-text-light mt-1">{getTotalItems()} {getTotalItems() === 1 ? "item" : "items"} in your cart</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <div key={`${item.id}-${index}`} className="bg-white rounded-lg border border-flipkart-border p-4 shadow-sm">
                <div className="flex gap-4">
                  {/* Product Image */}
                  <Link href={`/products/${item.id}`} className="flex-shrink-0">
                    <div className="w-24 h-24 bg-flipkart-gray rounded-[4px] overflow-hidden flex items-center justify-center relative">
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        className="object-contain p-1"
                        sizes="96px"
                      />
                      {item.discount > 0 && (
                        <span className="absolute top-1 left-1 bg-flipkart-error text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                          {item.discount}% OFF
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0 ml-4">
                    <Link href={`/products/${item.id}`} className="block">
                      <p className="text-xs text-flipkart-text-light font-semibold uppercase">{item.brand}</p>
                      <h3 className="text-sm font-medium text-flipkart-text line-clamp-2 mt-0.5 mb-2 hover:text-flipkart-blue transition-colors">
                        {item.name}
                      </h3>

                      {/* Price */}
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-base font-bold text-flipkart-dark">{formatPrice(item.price)}</span>
                        <span className="text-xs text-flipkart-text-light line-through">{formatPrice(item.originalPrice)}</span>
                        {item.discount > 0 && (
                          <span className="bg-flipkart-error text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                            {item.discount}% OFF
                          </span>
                        )}
                      </div>

                      {/* Variant */}
                      {item.variant && Object.keys(item.variant).length > 0 && (
                        <div className="mb-3 text-xs text-flipkart-text-light">
                          {Object.entries(item.variant).map(([key, value]) => (
                            <span key={key} className="mr-3">{key}: {value}</span>
                          ))}
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center gap-3 flex-wrap">
                        {/* Quantity Selector */}
                        <div className="flex items-center border border-flipkart-border rounded">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant)}
                            disabled={item.quantity <= 1}
                            className="px-3 py-1.5 bg-flipkart-gray hover:bg-flipkart-border transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => {
                              const qty = parseInt(e.target.value);
                              if (!isNaN(qty) && qty > 0) {
                                updateQuantity(item.id, qty, item.variant);
                              }
                            }}
                            className="w-12 text-center border-x border-flipkart-border focus:outline-none text-sm"
                            min={1}
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant)}
                            className="px-3 py-1.5 bg-flipkart-gray hover:bg-flipkart-border transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Wishlist */}
                        <button
                          onClick={() => {
                            if (isInWishlist(item.id)) {
                              // removeFromWishlist(item.id);
                            } else {
                              // addToWishlist(item.id);
                            }
                          }}
                          className="flex items-center gap-1 text-sm text-flipkart-text-light hover:text-flipkart-error transition-colors"
                        >
                          <Heart className={`w-4 h-4 ${isInWishlist(item.id) ? "fill-flipkart-error text-flipkart-error" : ""}`} />
                          <span>Save for Later</span>
                        </button>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.id, item.variant)}
                          className="flex items-center gap-1 text-sm text-flipkart-text-light hover:text-flipkart-error transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Price Summary */}
                    <div className="flex-shrink-0 ml-auto text-right">
                      <div className="text-lg font-bold text-flipkart-dark">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      <div className="text-xs text-flipkart-success mt-1">
                        Save {formatPrice((item.originalPrice - item.price) * item.quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon Section */}
              <div className="bg-white rounded-lg border border-flipkart-border p-4 mt-4">
                <h3 className="font-medium text-flipkart-text mb-3">Apply Coupon</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 px-4 py-2 border border-flipkart-border rounded-[2px] text-sm focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                    placeholder="Enter coupon code"
                  />
                  {appliedCoupon ? (
                    <>
                      <Button variant="secondary" size="sm" onClick={handleRemoveCoupon}>
                        Remove
                      </Button>
                    </>
                  ) : (
                    <Button variant="secondary" size="sm" onClick={handleCouponApply}>
                      Apply
                    </Button>
                  )}
                </div>
                {couponError && <p className="text-xs text-flipkart-error mt-1">{couponError}</p>}
                {couponSuccess && <p className="text-xs text-flipkart-success mt-1">{couponSuccess}</p>}
                {appliedCoupon && (
                  <div className="mt-2 p-2 bg-flipkart-success/10 text-flipkart-success text-sm rounded flex items-center justify-between">
                    <span>Coupon <strong>{appliedCoupon}</strong> applied!</span>
                    <button onClick={() => { setAppliedCoupon(null); setCouponCode(""); }} className="text-flipkart-success hover:underline text-xs">Remove</button>
                  </div>
                )}
              </div>

              {/* Trust Badges */}
              <div className="bg-white rounded-lg border border-flipkart-border p-4 mt-4 grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <Truck className="w-6 h-6 text-flipkart-success" />
                  <p className="text-xs font-medium text-flipkart-text">FREE Delivery</p>
                  <p className="text-[10px] text-flipkart-text-light">On orders above ₹499</p>
                </div>
                <div className="flex flex-col items-center gap-2 border-x border-flipkart-border">
                  <RotateCcw className="w-6 h-6 text-flipkart-blue" />
                  <p className="text-xs font-medium text-flipkart-text">10 Days Return</p>
                  <p className="text-[10px] text-flipkart-text-light">Easy replacement</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Shield className="w-6 h-6 text-flipkart-purple" />
                  <p className="text-xs font-medium text-flipkart-text">Secure Payment</p>
                  <p className="text-[10px] text-flipkart-text-light">100% safe</p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg border border-flipkart-border p-4 sticky top-20 h-fit shadow-sm">
                <h2 className="font-bold text-flipkart-text mb-4">Price Details</h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-flipkart-text-light">Price ({getTotalItems()} items)</span>
                    <span className="text-flipkart-text">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-flipkart-success">
                    <span>Discount</span>
                    <span>-{formatPrice(savings)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-flipkart-text-light">Delivery Charges</span>
                    <span className={delivery === 0 ? "text-flipkart-success" : "text-flipkart-text"}>
                      {delivery === 0 ? "FREE" : formatPrice(delivery)}
                    </span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-sm text-flipkart-success">
                      <span>Coupon Discount</span>
                      <span>-₹50</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-flipkart-border pt-4">
                  <div className="flex justify-between font-bold text-lg mb-4">
                    <span>Total Amount</span>
                    <span>{formatPrice(total)}</span>
                  </div>

                  <div className="text-xs text-flipkart-text-light mb-4">
                    <p>You will save {formatPrice(savings)} on this order</p>
                    <p>Inclusive of all taxes</p>
                  </div>

                  <div className="space-y-3">
                    <Button onClick={handleProceedToCheckout} variant="primary" className="w-full py-3 text-base font-bold" size="lg">
                      PLACE ORDER
                    </Button>
                    <Button variant="secondary" className="w-full py-3" onClick={() => router.push("/products")}>
                      Continue Shopping
                    </Button>
                  </div>

                  <div className="mt-4 pt-4 border-t border-flipkart-border grid grid-cols-3 gap-2 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <Star className="w-5 h-5 text-flipkart-success" />
                      <span className="text-xs text-flipkart-text">SuperCoins</span>
                      <span className="text-xs text-flipkart-text-light">Earn up to 50</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 border-x border-flipkart-border">
                      <Gift className="w-5 h-5 text-flipkart-blue" />
                      <span className="text-xs text-flipkart-text">Offers</span>
                      <span className="text-xs text-flipkart-text-light">Bank offers available</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <span className="w-5 h-5 text-flipkart-purple">🛡️</span>
                      <span className="text-xs text-flipkart-text">Secure</span>
                      <span className="text-xs text-flipkart-text-light">100% Safe</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}