import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem } from "@/types";
import { cartApi } from "@/lib/api";

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  isLoading: boolean;
  addItem: (product: CartItem) => Promise<void>;
  removeItem: (id: string, variant?: Record<string, string>) => Promise<void>;
  updateQuantity: (id: string, qty: number, variant?: Record<string, string>) => Promise<void>;
  clearCart: () => Promise<void>;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  fetchCart: () => Promise<void>;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      isLoading: false,

      // Fetch cart from API
      fetchCart: async () => {
        set({ isLoading: true });
        try {
          const response = await cartApi.get();
          set({ items: response.items, isLoading: false });
        } catch (error) {
          console.error("Failed to fetch cart:", error);
          set({ isLoading: false });
        }
      },

      // Add item - API first, then local state
      addItem: async (product) => {
        const variantKey = JSON.stringify(product.selectedVariant || {});
        const existingItem = get().items.find(
          (item) => item.id === product.id && JSON.stringify(item.selectedVariant || {}) === variantKey
        );

        if (existingItem) {
          await get().updateQuantity(product.id, existingItem.quantity + product.quantity, product.selectedVariant);
        } else {
          // Optimistic update
          set((state) => ({ items: [...state.items, product], isCartOpen: true }));

          try {
            await cartApi.add(product.id, product.quantity, product.selectedVariant);
          } catch (error) {
            // Revert on error
            set((state) => ({
              items: state.items.filter(item => !(item.id === product.id && JSON.stringify(item.selectedVariant || {}) === JSON.stringify(product.selectedVariant || {})))
            }));
            console.error("Failed to add to cart:", error);
          }
        }
      },

      removeItem: async (id, variant) => {
        const variantKey = JSON.stringify(variant || {});
        // Optimistic update
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.id === id && JSON.stringify(item.selectedVariant || {}) === variantKey)
          ),
        }));

        try {
          await cartApi.remove(id);
        } catch (error) {
          // Revert on error - need to fetch full cart again
          await get().fetchCart();
          console.error("Failed to remove from cart:", error);
        }
      },

      updateQuantity: async (id, qty, variant) => {
        const variantKey = JSON.stringify(variant || {});
        // Optimistic update
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id && JSON.stringify(item.selectedVariant || {}) === variantKey
              ? { ...item, quantity: Math.max(1, qty) }
              : item
          ),
        }));

        try {
          await cartApi.update(id, qty);
        } catch (error) {
          await get().fetchCart();
          console.error("Failed to update quantity:", error);
        }
      },

      clearCart: async () => {
        set({ items: [] });
        try {
          // If you want to clear cart on server too, implement a clear endpoint
          // await cartApi.clear();
        } catch (error) {
          console.error("Failed to clear cart:", error);
        }
      },

      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),

      getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      getSubtotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    { name: "megamart-cart", partialize: (state) => ({ items: state.items }) }
  )
);