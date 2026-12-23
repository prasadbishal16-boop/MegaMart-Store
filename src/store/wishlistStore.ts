import { create } from "zustand";
import { persist } from "zustand/middleware";
import { wishlistApi } from "@/lib/api";

interface WishlistItem {
  id: string;
  productId: string;
  product: any;
  createdAt: string;
}

interface WishlistState {
  items: WishlistItem[];
  isLoading: boolean;
  addItem: (productId: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  fetchWishlist: () => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  getCount: () => number;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      fetchWishlist: async () => {
        set({ isLoading: true });
        try {
          const response = await wishlistApi.get();
          if (response.success) {
            set({ items: response.wishlist, isLoading: false });
          }
        } catch (error) {
          console.error("Failed to fetch wishlist:", error);
          set({ isLoading: false });
        }
      },

      addItem: async (productId) => {
        // Optimistic update
        set((state) => ({
          items: [...state.items, { id: `temp-${Date.now()}`, productId, product: null, createdAt: new Date().toISOString() }]
        }));

        try {
          const response = await wishlistApi.add(productId);
          if (response.success) {
            await get().fetchWishlist();
          }
        } catch (error) {
          // Revert on error
          await get().fetchWishlist();
          console.error("Failed to add to wishlist:", error);
        }
      },

      removeItem: async (productId) => {
        // Optimistic update
        set((state) => ({
          items: state.items.filter(item => item.productId !== productId)
        }));

        try {
          await wishlistApi.remove(productId);
        } catch (error) {
          await get().fetchWishlist();
          console.error("Failed to remove from wishlist:", error);
        }
      },

      isInWishlist: (productId) => {
        return get().items.some(item => item.productId === productId);
      },

      getCount: () => get().items.length,
    }),
    { name: "megamart-wishlist", partialize: (state) => ({ items: state.items }) }
  )
);