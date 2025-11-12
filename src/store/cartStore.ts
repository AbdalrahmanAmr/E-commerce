import { create } from "zustand";
import { CartItem } from "../types/product.types";

export interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  removeItemByProductId: (productId: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const loadCartFromStorage = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem("cart-storage");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (items: CartItem[]) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("cart-storage", JSON.stringify(items));
  } catch {
    // Ignore storage errors
  }
};

export const useCartStore = create<CartStore>((set) => ({
  items: loadCartFromStorage(),
  isOpen: false,
  addItem: (item) =>
    set((state) => {
      const existingItem = state.items.find(
        (i) => i.productId === item.productId
      );
      let newItems: CartItem[];
      if (existingItem) {
        newItems = state.items.map((i) =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      } else {
        newItems = [...state.items, item];
      }
      saveCartToStorage(newItems);
      return { items: newItems };
    }),
  removeItem: (id) =>
    set((state) => {
      const newItems = state.items.filter((item) => item.id !== id);
      saveCartToStorage(newItems);
      return { items: newItems };
    }),
  removeItemByProductId: (productId) =>
    set((state) => {
      const newItems = state.items.filter(
        (item) => item.productId !== productId
      );
      saveCartToStorage(newItems);
      return { items: newItems };
    }),
  updateQuantity: (id, quantity) =>
    set((state) => {
      const newItems = state.items
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item
        )
        .filter((item) => item.quantity > 0);
      saveCartToStorage(newItems);
      return { items: newItems };
    }),
  clearCart: () => {
    saveCartToStorage([]);
    set({ items: [] });
  },
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
}));
