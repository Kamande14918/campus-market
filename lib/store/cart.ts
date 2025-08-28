// lib/store/cart.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartItem = { id: string; name: string; price: number; qty: number };

type CartState = {
  items: CartItem[];
  add: (it: CartItem) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (it: CartItem) =>
        set((s: CartState) => {
          const exists = s.items.find((x: CartItem) => x.id === it.id);
          if (exists) {
            return {
              items: s.items.map((x: CartItem) => (x.id === it.id ? { ...x, qty: x.qty + it.qty } : x)),
            };
          }
          return { items: [...s.items, it] };
        }),
      remove: (id: string) => set((s: CartState) => ({ items: s.items.filter((i: CartItem) => i.id !== id) })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((s: number, it: CartItem) => s + it.price * it.qty, 0),
    }),
    {
      name: "cart-storage",
      partialize: (state: CartState) => ({ items: state.items }),
    }
  )
);

