import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem } from "@/types";

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (product: CartItem) => void;
  removeItem: (id: string, variant?: Record<string, string>) => void;
  updateQuantity: (id: string, qty: number, variant?: Record<string, string>) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      
      addItem: (product) => set((state) => {
        const variantKey = JSON.stringify(product.selectedVariant || {});
        const existingIndex = state.items.findIndex(
          (item) => item.id === product.id && JSON.stringify(item.selectedVariant || {}) === variantKey
        );
        
        if (existingIndex > -1) {
          const newItems = [...state.items];
          newItems[existingIndex].quantity += product.quantity;
          return { items: newItems, isCartOpen: true };
        }
        return { items: [...state.items, product], isCartOpen: true };
      }),
      
      removeItem: (id, variant) => set((state) => ({
        items: state.items.filter(
          (item) => !(item.id === id && JSON.stringify(item.selectedVariant || {}) === JSON.stringify(variant || {}))
        ),
      })),
      
      updateQuantity: (id, qty, variant) => set((state) => ({
        items: state.items.map((item) =>
          item.id === id && JSON.stringify(item.selectedVariant || {}) === JSON.stringify(variant || {})
            ? { ...item, quantity: Math.max(1, qty) }
            : item
        ),
      })),
      
      clearCart: () => set({ items: [] }),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      getSubtotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    { name: "megamart-cart" }
  )
);