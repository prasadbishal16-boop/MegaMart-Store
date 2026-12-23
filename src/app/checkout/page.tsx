"use client";
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ChevronRight, MapPin, User, CreditCard, Banknote, Wallet, Shield, Clock, CheckCircle, AlertCircle, ChevronLeft, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { useAuth } from "@/context/AuthContext";
import { ordersApi, addressesApi } from "@/lib/api";

type Step = "address" | "payment" | "review";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, getTotalItems, fetchCart } = useCartStore();
  const { user } = useAuth();
  const [step, setStep] = useState<Step>("address");
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
    type: "Home"
  });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking" | "cod" | "wallet">("upi");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: ""
  });
  const [upiId, setUpiId] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savings = items.reduce((sum, item) => sum + (item.originalPrice - item.price) * item.quantity, 0);
  const delivery = subtotal >= 499 ? 0 : 40;
  const total = subtotal + delivery;

  useEffect(() => {
    fetchCart();
    if (user) {
      fetchAddresses();
    }
  }, [user, fetchCart]);

  const fetchAddresses = async () => {
    try {
      const response = await fetch("/api/addresses", { credentials: "include" });
      const data = await response.json();
      if (data.success && data.addresses.length > 0) {
        setAddresses(data.addresses);
        const defaultAddr = data.addresses.find((a: any) => a.isDefault);
        setSelectedAddressId(defaultAddr ? defaultAddr.id : data.addresses[0].id);
      }
    } catch (err) {
      console.error("Failed to fetch addresses:", err);
    }
  };

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(newAddress)
      });
      const data = await response.json();
      if (data.success) {
        setAddresses([...addresses, data.address]);
        setSelectedAddressId(data.address.id);
        setShowAddressForm(false);
        setNewAddress({ name: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "", type: "Home" });
      }
    } catch (err) {
      console.error("Failed to add address:", err);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      setOrderError("Please select a delivery address");
      return;
    }
    if (step === "payment" && paymentMethod === "card" && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv)) {
      setOrderError("Please fill in all card details");
      return;
    }
    if (step === "payment" && paymentMethod === "upi" && !upiId) {
      setOrderError("Please enter your UPI ID");
      return;
    }

    setPlacingOrder(true);
    setOrderError("");

    try {
      let paymentData: any = { method: paymentMethod };

      if (paymentMethod === "card") {
        paymentData = { ...paymentData, cardLast4: cardDetails.number.slice(-4) };
      } else if (paymentMethod === "upi") {
        paymentData = { ...paymentData, upiId };
      } else if (paymentMethod === "wallet") {
        paymentData = { ...paymentData, walletType: "megamart" };
      }

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          addressId: selectedAddressId,
          paymentMethod,
          paymentData
        })
      });

      const data = await response.json();

      if (data.success) {
        setOrderSuccess(true);
        setOrderId(data.order.id);
      } else {
        setOrderError(data.message || "Failed to place order");
      }
    } catch (err) {
      setOrderError("Failed to place order. Please try again.");
      console.error("Order error:", err);
    } finally {
      setPlacingOrder(false);
    }
  };

  const goToNextStep = () => {
    if (step === "address" && !selectedAddressId) {
      setOrderError("Please select or add a delivery address");
      return;
    }
    if (step === "payment") {
      if (paymentMethod === "card" && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv)) {
        setOrderError("Please fill in all card details");
        return;
      }
      if (paymentMethod === "upi" && !upiId) {
        setOrderError("Please enter your UPI ID");
        return;
      }
    }
    setOrderError("");
    if (step === "address") setStep("payment");
    else if (step === "payment") setStep("review");
  };

  const goToPrevStep = () => {
    if (step === "payment") setStep("address");
    else if (step === "review") setStep("payment");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-flipkart-gray flex items-center justify-center">
        <div className="text-center p-10">
          <h1 className="text-2xl font-bold text-flipkart-text mb-2">Your cart is empty</h1>
          <Link href="/products" className="text-flipkart-blue hover:underline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-flipkart-gray flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center animate-fade-in">
          <div className="w-20 h-20 bg-flipkart-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-flipkart-success" />
          </div>
          <h1 className="text-2xl font-bold text-flipkart-text mb-2">Order Placed Successfully!</h1>
          <p className="text-flipkart-text-light mb-2">Thank you for shopping with MegaMart</p>
          <p className="text-sm text-flipkart-text-light mb-6">Order ID: <strong className="text-flipkart-text font-mono">{orderId}</strong></p>
          <p className="text-xs text-flipkart-text-light mb-6">An email/SMS has been sent with your order details.</p>
          <div className="flex gap-3">
            <Link href="/orders" className="flex-1 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90 transition-colors">
              View Orders
            </Link>
            <Link href="/products" className="flex-1 border border-flipkart-border text-flipkart-text font-bold py-3 px-6 rounded-sm hover:bg-flipkart-gray transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-flipkart-gray flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <h1 className="text-2xl font-bold text-flipkart-text mb-2">Login Required</h1>
          <p className="text-flipkart-text-light mb-6">Please login to continue with checkout</p>
          <Link href="/login" className="inline-flex items-center gap-2 bg-flipkart-blue text-white font-bold py-3 px-6 rounded-sm shadow-sm hover:bg-flipkart-blue/90">
            <span>Login / Signup</span>
          </Link>
        </div>
      </div>
    );
  }

  const selectedAddress = addresses.find(a => a.id === selectedAddressId);

  return (
    <div className="min-h-screen bg-flipkart-gray">
      <div className="max-w-[1600px] mx-auto px-4 py-6">
        {/* Progress Steps */}
        <div className="bg-white rounded-lg border border-flipkart-border p-4 mb-6">
          <div className="flex items-center justify-between">
            {["address", "payment", "review"].map((s, i) => (
              <React.Fragment key={s}>
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    step === s || (step === "payment" && i === 0) || (step === "review" && i < 2)
                      ? "bg-flipkart-blue text-white"
                      : "bg-flipkart-gray text-flipkart-text-light"
                  }`}>
                    {step === s || (step === "payment" && i === 0) || (step === "review" && i < 2)
                      ? <CheckCircle className="w-5 h-5" />
                      : i + 1}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${step === s ? "text-flipkart-blue" : "text-flipkart-text-light"}`}>
                    {s === "address" ? "Delivery Address" : s === "payment" ? "Payment" : "Review"}
                  </span>
                </div>
                {i < 2 && (
                  <div className={`w-20 h-0.5 mx-2 ${step === "payment" && i === 0 ? "bg-flipkart-blue" : step === "review" ? "bg-flipkart-blue" : "bg-flipkart-gray"}`} />
                )}
              )}
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-flipkart-border p-4 sticky top-20 h-fit shadow-sm">
              <h2 className="font-bold text-flipkart-text mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {items.map((item, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="w-16 h-16 bg-flipkart-gray rounded-[4px] overflow-hidden flex-shrink-0 relative">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-contain p-1" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-flipkart-text-light font-semibold uppercase">{item.brand}</p>
                      <p className="text-sm font-medium text-flipkart-text line-clamp-2">{item.name}</p>
                      <p className="text-sm font-bold text-flipkart-dark">{formatPrice(item.price)} x {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-flipkart-border pt-4">
                <div className="flex justify-between text-sm"><span className="text-flipkart-text-light">Subtotal ({getTotalItems()} items)</span><span>{formatPrice(items.reduce((sum, item) => sum + item.price * item.quantity, 0))}</span></div>
                <div className="flex justify-between text-sm text-flipkart-success"><span>Savings</span><span>-{formatPrice(savings)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-flipkart-text-light">Delivery</span><span className={delivery === 0 ? "text-flipkart-success" : ""}>{delivery === 0 ? "FREE" : formatPrice(delivery)}</span></div>
                <div className="flex justify-between font-bold text-lg border-t border-flipkart-border pt-2"><span>Total</span><span>{formatPrice(total)}</span></div>
              </div>
              <div className="mt-4 pt-4 border-t border-flipkart-border grid grid-cols-3 gap-2 text-center">
                <div className="flex flex-col items-center gap-1"><Shield className="w-5 h-5 text-flipkart-success" /><span className="text-xs text-flipkart-text">Secure</span><span className="text-xs text-flipkart-text-light">Payment</span></div>
                <div className="flex flex-col items-center gap-1 border-x border-flipkart-border"><RotateCcw className="w-5 h-5 text-flipkart-blue" /><span className="text-xs text-flipkart-text">Return</span><span className="text-xs text-flipkart-text-light">10 Days</span></div>
                <div className="flex flex-col items-center gap-1"><Truck className="w-5 h-5 text-flipkart-success" /><span className="text-xs text-flipkart-text">Delivery</span><span className="text-xs text-flipkart-text-light">Tomorrow</span></div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Delivery Address */}
            {step === "address" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <h2 className="text-xl font-bold text-flipkart-text mb-6">Delivery Address</h2>
                {orderError && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">{orderError}</div>}

                <div className="space-y-3">
                  {addresses.map(addr => (
                    <label
                      key={addr.id}
                      className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedAddressId === addr.id
                          ? "border-flipkart-blue bg-flipkart-blue/5"
                          : "border-flipkart-border hover:border-flipkart-blue"
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        value={addr.id}
                        checked={selectedAddressId === addr.id}
                        onChange={() => { setSelectedAddressId(addr.id); setOrderError(""); }}
                        className="mt-1 text-flipkart-blue focus:ring-flipkart-blue"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <strong className="text-flipkart-text">{addr.name}</strong>
                          {addr.isDefault && <span className="text-xs bg-flipkart-blue text-white px-2 py-0.5 rounded">Default</span>}
                          <span className="text-xs text-flipkart-text-light">{addr.type}</span>
                        </div>
                        <p className="text-sm text-flipkart-text-light mt-1">{addr.line1}{addr.line2 ? ", " + addr.line2 : ""}</p>
                        <p className="text-sm text-flipkart-text-light">{addr.city}, {addr.state} - {addr.pincode}</p>
                        <p className="text-sm text-flipkart-text-light">{addr.phone}</p>
                      </div>
                    </label>
                  ))}

                  <button
                    onClick={() => { setShowAddressForm(true); setOrderError(""); }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-flipkart-border rounded-lg text-flipkart-blue hover:bg-flipkart-blue/5 transition-colors"
                  >
                    <MapPin className="w-5 h-5" />
                    <span className="font-medium">Add New Address</span>
                  </button>
                </div>

                {/* Add Address Form */}
                {showAddressForm && (
                  <div className="mt-6 p-6 bg-flipkart-gray/50 rounded-lg">
                    <h3 className="font-bold text-flipkart-text mb-4">Add New Address</h3>
                    <form onSubmit={handleAddressSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Full Name</label>
                          <input
                            type="text"
                            value={newAddress.name}
                            onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                            className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Phone Number</label>
                          <input
                            type="tel"
                            value={newAddress.phone}
                            onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                            className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                            required
                            maxLength={10}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Flat, House no., Building, Company, Apartment</label>
                        <input
                          type="text"
                          value={newAddress.line1}
                          onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                          className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Area, Street, Sector, Village, Landmark (Optional)</label>
                        <input
                          type="text"
                          value={newAddress.line2}
                          onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })}
                          className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">City</label>
                          <input
                            type="text"
                            value={newAddress.city}
                            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                            className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">State</label>
                          <input
                            type="text"
                            value={newAddress.state}
                            onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                            className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">PIN Code</label>
                          <input
                            type="text"
                            value={newAddress.pincode}
                            onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                            className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                            required
                            maxLength={6}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Address Type</label>
                        <select
                          value={newAddress.type}
                          onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value })}
                          className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                        >
                          <option value="Home">Home</option>
                          <option value="Work">Work</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newAddress.isDefault}
                          onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
                          className="text-flipkart-blue focus:ring-flipkart-blue"
                        />
                        <span className="text-sm">Set as default address</span>
                      </label>
                      <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">Save Address</Button>
                        <Button type="button" variant="secondary" onClick={() => setShowAddressForm(false)} className="flex-1">Cancel</Button>
                      </div>
                    </form>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <Button variant="secondary" onClick={goToNextStep} className="w-full sm:w-auto px-8">
                  Continue
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
            )}

            {/* Step 2: Payment */}
            {step === "payment" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <h2 className="text-xl font-bold text-flipkart-text mb-6">Payment Method</h2>
                {orderError && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">{orderError}</div>}

                <div className="space-y-3">
                  {/* UPI */}
                  <label className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "upi" ? "border-flipkart-blue bg-flipkart-blue/5" : "border-flipkart-border hover:border-flipkart-blue"
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === "upi"}
                      onChange={() => setPaymentMethod("upi")}
                      className="text-flipkart-blue focus:ring-flipkart-blue"
                    />
                    <div className="flex-1 flex items-center gap-3">
                      <div className="w-10 h-10 bg-flipkart-blue/10 rounded-lg flex items-center justify-center">
                        <Wallet className="w-5 h-5 text-flipkart-blue" />
                      </div>
                      <div>
                        <p className="font-medium text-flipkart-text">UPI</p>
                        <p className="text-sm text-flipkart-text-light">Pay via UPI apps (PhonePe, Google Pay, Paytm, BHIM)</p>
                      </div>
                    </div>
                  </label>

                  {/* Credit/Debit Card */}
                  <label className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "card" ? "border-flipkart-blue bg-flipkart-blue/5" : "border-flipkart-border hover:border-flipkart-blue"
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                      className="text-flipkart-blue focus:ring-flipkart-blue"
                    />
                    <div className="flex-1 flex items-center gap-3">
                      <div className="w-10 h-10 bg-flipkart-orange/10 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-flipkart-orange" />
                      </div>
                      <div>
                        <p className="font-medium text-flipkart-text">Credit / Debit Card</p>
                        <p className="text-sm text-flipkart-text-light">Visa, Mastercard, RuPay, American Express</p>
                      </div>
                    </div>
                  </label>

                  {/* Net Banking */}
                  <label className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "netbanking" ? "border-flipkart-blue bg-flipkart-blue/5" : "border-flipkart-border hover:border-flipkart-blue"
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="netbanking"
                      checked={paymentMethod === "netbanking"}
                      onChange={() => setPaymentMethod("netbanking")}
                      className="text-flipkart-blue focus:ring-flipkart-blue"
                    />
                    <div className="flex-1 flex items-center gap-3">
                      <div className="w-10 h-10 bg-flipkart-green/10 rounded-lg flex items-center justify-center">
                        <Banknote className="w-5 h-5 text-flipkart-green" />
                      </div>
                      <div>
                        <p className="font-medium text-flipkart-text">Net Banking</p>
                        <p className="text-sm text-flipkart-text-light">Pay directly from your bank account</p>
                      </div>
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  <label className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "cod" ? "border-flipkart-blue bg-flipkart-blue/5" : "border-flipkart-border hover:border-flipkart-blue"
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="text-flipkart-blue focus:ring-flipkart-blue"
                    />
                    <div className="flex-1 flex items-center gap-3">
                      <div className="w-10 h-10 bg-flipkart-gray/10 rounded-lg flex items-center justify-center">
                        <Banknote className="w-5 h-5 text-flipkart-text-light" />
                      </div>
                      <div>
                        <p className="font-medium text-flipkart-text">Cash on Delivery</p>
                        <p className="text-sm text-flipkart-text-light">Pay when you receive the order</p>
                      </div>
                    </div>
                  </label>

                  {/* Wallet */}
                  <label className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "wallet" ? "border-flipkart-blue bg-flipkart-blue/5" : "border-flipkart-border hover:border-flipkart-blue"
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="wallet"
                      checked={paymentMethod === "wallet"}
                      onChange={() => setPaymentMethod("wallet")}
                      className="text-flipkart-blue focus:ring-flipkart-blue"
                    />
                    <div className="flex-1 flex items-center gap-3">
                      <div className="w-10 h-10 bg-flipkart-purple/10 rounded-lg flex items-center justify-center">
                        <Wallet className="w-5 h-5 text-flipkart-purple" />
                      </div>
                      <div>
                        <p className="font-medium text-flipkart-text">MegaMart Wallet</p>
                        <p className="text-sm text-flipkart-text-light">Use your wallet balance (Balance: ₹0.00)</p>
                      </div>
                    </div>
                  </label>
                </div>

                {/* UPI Input */}
                {paymentMethod === "upi" && (
                  <div className="mt-4 p-4 bg-flipkart-gray/50 rounded-lg">
                    <label className="block text-sm font-medium mb-2">UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@upi / yourname@okhdfcbank / mobileno@ibl"
                      className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                    />
                    <p className="text-xs text-flipkart-text-light mt-2">Enter your UPI ID (VPA) to pay via UPI app</p>
                  </div>
                )}

                {/* Card Input */}
                {paymentMethod === "card" && (
                  <div className="mt-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Card Number</label>
                        <input
                          type="text"
                          value={cardDetails.number}
                          onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value.replace(/\s/g, "").slice(0, 16) })}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                          maxLength={19}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value.slice(0, 5) })}
                          placeholder="MM/YY"
                          className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                          maxLength={5}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Name on Card</label>
                        <input
                          type="text"
                          value={cardDetails.name}
                          onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">CVV</label>
                        <input
                          type="password"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.slice(0, 4) })}
                          placeholder="123"
                          className="w-full px-4 py-2 border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between gap-3 mt-6">
                <Button variant="secondary" onClick={goToPrevStep} className="w-full sm:w-auto px-8">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button variant="primary" onClick={goToNextStep} className="w-full sm:w-auto px-8">
                  Continue
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
            )}

            {/* Step 3: Review */}
            {step === "review" && (
              <div className="bg-white rounded-lg border border-flipkart-border p-6">
                <h2 className="text-xl font-bold text-flipkart-text mb-6">Review Your Order</h2>

                {/* Address */}
                <div className="mb-6 p-4 border border-flipkart-border rounded-lg">
                  <h3 className="font-medium text-flipkart-text mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-flipkart-blue" />
                    Delivery Address
                  </h3>
                  {selectedAddress && (
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">{selectedAddress.name}</p>
                        <p className="text-sm text-flipkart-text-light">{selectedAddress.phone}</p>
                        <p className="text-sm text-flipkart-text-light">{selectedAddress.line1}{selectedAddress.line2 ? ", " + selectedAddress.line2 : ""}</p>
                        <p className="text-sm text-flipkart-text-light">{selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pincode}</p>
                      </div>
                      <Button variant="tertiary" size="sm" onClick={() => setStep("address")}>Change</Button>
                    </div>
                  )}
                </div>

                {/* Items */}
                <div className="mb-6">
                  <h3 className="font-medium text-flipkart-text mb-3">Order Items ({items.length})</h3>
                  <div className="space-y-3">
                    {items.map((item, index) => (
                      <div key={index} className="flex gap-3 p-3 border border-flipkart-border rounded-lg">
                        <img src={item.images[0]} alt={item.name} className="w-16 h-16 object-contain bg-flipkart-gray rounded" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-2">{item.name}</p>
                          <p className="text-xs text-flipkart-text-light">{item.brand}</p>
                          <p className="text-sm font-bold text-flipkart-dark">{formatPrice(item.price)} x {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6 p-4 border border-flipkart-border rounded-lg">
                  <h3 className="font-medium text-flipkart-text mb-3 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-flipkart-blue" />
                    Payment Method
                  </h3>
                  <p>{paymentMethod === "upi" ? "UPI" : paymentMethod === "card" ? "Credit/Debit Card" : paymentMethod === "netbanking" ? "Net Banking" : paymentMethod === "cod" ? "Cash on Delivery" : "Wallet"}</p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-flipkart-text-light">Subtotal ({getTotalItems()} items)</span><span>{formatPrice(subtotal)}</span></div>
                  <div className="flex justify-between text-sm text-flipkart-success"><span>Savings</span><span>-{formatPrice(savings)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-flipkart-text-light">Delivery</span><span>{delivery === 0 ? "FREE" : formatPrice(delivery)}</span></div>
                  <div className="flex justify-between font-bold text-lg border-t border-flipkart-border pt-2"><span>Total</span><span>{formatPrice(total)}</span></div>
                </div>

                <div className="flex justify-between gap-3 mt-6">
                  <Button variant="secondary" onClick={goToPrevStep} className="w-full sm:w-auto px-8">
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handlePlaceOrder}
                    disabled={placingOrder}
                    className="w-full sm:w-auto px-8"
                  >
                    {placingOrder ? (
                      <>
                        <span className="animate-spin mr-2">⏳</span>
                        Placing Order...
                      </>
                    ) : (
                      <>
                        Place Order
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 mt-8 text-center">
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-lg border border-flipkart-border">
                <Shield className="w-8 h-8 text-flipkart-success" />
                <p className="text-sm font-medium text-flipkart-text">Secure Payment</p>
                <p className="text-xs text-flipkart-text-light">100% safe & encrypted</p>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-lg border border-flipkart-border border-x border-flipkart-border">
                <RotateCcw className="w-8 h-8 text-flipkart-blue" />
                <p className="text-sm font-medium text-flipkart-text">Easy Returns</p>
                <p className="text-xs text-flipkart-text-light">10 days replacement</p>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-lg border border-flipkart-border">
                <Truck className="w-8 h-8 text-flipkart-success" />
                <p className="text-sm font-medium text-flipkart-text">Fast Delivery</p>
                <p className="text-xs text-flipkart-text-light">Delivered by Tomorrow</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}