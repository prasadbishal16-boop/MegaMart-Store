"use client";
import { useEffect } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function CartSidebar() {
  const { items, isCartOpen, toggleCart, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();
  const shipping = subtotal > 0 && subtotal < 500 ? 40 : 0;
  const total = subtotal + shipping;

  useEffect(() => {
    if (isCartOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40 animate-fade-in" onClick={toggleCart} />
      <aside className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-xl flex flex-col animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b border-flipkart-border sticky top-0 bg-white z-10">
          <h2 className="text-lg font-bold text-flipkart-dark flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-flipkart-blue" /> My Cart ({items.length})
          </h2>
          <button onClick={toggleCart} className="p-1 hover:bg-flipkart-gray rounded-full"><X className="w-6 h-6" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-flipkart-text-light">
              <ShoppingBag className="w-16 h-16 mb-4 text-flipkart-border" />
              <p className="text-lg font-medium">Your cart is empty</p>
              <Button onClick={toggleCart} variant="primary" className="mt-4">Continue Shopping</Button>
            </div>
          ) : (
            items.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex gap-3 relative">
                <div className="relative w-20 h-20 flex-shrink-0 rounded bg-flipkart-gray overflow-hidden">
                  <Image src={item.images[0]} alt={item.name} fill className="object-cover" sizes="80px" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-flipkart-text line-clamp-2">{item.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-flipkart-dark">{formatPrice(item.price)}</span>
                    <div className="flex items-center border border-flipkart-border rounded overflow-hidden">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedVariant)} className="px-2 py-1 hover:bg-flipkart-gray"><Minus className="w-4 h-4" /></button>
                      <span className="px-3 py-1 text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedVariant)} className="px-2 py-1 hover:bg-flipkart-gray"><Plus className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
                <button onClick={() => removeItem(item.id, item.selectedVariant)} className="text-flipkart-text-light hover:text-flipkart-error p-2"><Trash2 className="w-5 h-5" /></button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-flipkart-border p-4 bg-flipkart-gray/50 space-y-3 sticky bottom-0">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivery Charges</span>
              <span className="font-medium">{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-flipkart-dark pt-2 border-t border-flipkart-border">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Button variant="primary" size="xl" className="w-full" onClick={() => alert("Checkout flow coming soon!")}>Proceed to Checkout</Button>
          </div>
        )}
      </aside>
    </>
  );
}