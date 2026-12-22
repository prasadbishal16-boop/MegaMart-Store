"use client";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const shipping = subtotal > 0 && subtotal < 500 ? 40 : 0;
  const total = subtotal + shipping;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">My Shopping Cart ({items.length})</h1>
      
      {items.length === 0 ? (
        <div className="bg-white rounded shadow p-12 text-center">
          <h2 className="text-xl font-bold mb-2">Your Cart is Empty</h2>
          <p className="text-flipkart-text-light mb-6">Add items to get started.</p>
          <Link href="/"><Button variant="primary">Continue Shopping</Button></Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map((item, index) => (
              <div key={`${item.id}-${index}`} className="bg-white rounded shadow p-4 flex gap-4 items-center">
                <div className="relative w-20 h-20 flex-shrink-0 bg-flipkart-gray rounded">
                  <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                  <p className="font-bold text-base mt-1">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border rounded">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedVariant)} className="px-2 py-0.5"><Minus className="w-3.5 h-3.5" /></button>
                      <span className="px-3 text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedVariant)} className="px-2 py-0.5"><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                    <button onClick={() => removeItem(item.id, item.selectedVariant)} className="text-flipkart-error hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded shadow p-6 h-fit space-y-4">
            <h2 className="font-bold text-lg border-b pb-2">Price Details</h2>
            <div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-sm"><span>Delivery</span><span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span></div>
            <div className="flex justify-between font-bold text-base border-t pt-2"><span>Total</span><span>{formatPrice(total)}</span></div>
            <Button variant="primary" size="lg" className="w-full" onClick={() => alert("Order Placed Successfully! (Demo)")}>Place Order</Button>
            <Button variant="ghost" size="sm" className="w-full text-red-500" onClick={clearCart}>Clear Cart</Button>
          </div>
        </div>
      )}
    </div>
  );
}