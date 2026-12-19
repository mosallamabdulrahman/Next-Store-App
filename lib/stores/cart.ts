import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@app/types/product";

export type CartItem = Product & { quantity: number };

type CartStore = {
  cart: CartItem[];
  favorites: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  toggleFavorite: (product: Product) => void;
  removeFromFavorites: (productId: number) => void;
  removeAllFavorites: () => void;
};

const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: [],
      favorites: [],

      addToCart: (product) =>
        set((s) => {
          const exists = s.cart.find((p) => p.id === product.id);
          return {
            cart: exists
              ? s.cart.map((p) =>
                  p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p,
                )
              : [...s.cart, { ...product, quantity: 1 }],
          };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((product) => product.id !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((s) => ({
          cart:
            quantity <= 0
              ? s.cart.filter((p) => p.id !== productId)
              : s.cart.map((p) =>
                  p.id === productId ? { ...p, quantity } : p,
                ),
        })),
      toggleFavorite: (product) =>
        set((s) => ({
          favorites: s.favorites.some((p) => p.id === product.id)
            ? s.favorites.filter((p) => p.id !== product.id)
            : [...s.favorites, product],
        })),
      removeFromFavorites: (productId) =>
        set((s) => ({
          favorites: s.favorites.filter((p) => p.id !== productId),
        })),
      removeAllFavorites: () =>
        set(() => ({
          favorites: [],
        })),
    }),
    {
      name: "shop-storage",
    },
  ),
);
export const selectCartCount = (s: CartStore) =>
  s.cart.reduce((n, i) => n + i.quantity, 0);

export const selectCartSubtotal = (s: CartStore) =>
  s.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

export default useCartStore;
