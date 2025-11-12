import { useCallback } from "react";
import { useCartStore } from "../store/cartStore";
import { Product, CartItem } from "../types/product.types";

export interface UseCartReturn {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeItem: (id: string) => void;
  removeItemByProductId: (productId: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getTax: () => number;
  getShipping: () => number;
  getTotal: () => number;
}

export const useCart = (): UseCartReturn => {
  const {
    items,
    addItem,
    removeItem,
    removeItemByProductId,
    updateQuantity,
    clearCart,
    isOpen,
    openCart,
    closeCart,
  } = useCartStore();

  const addToCart = useCallback(
    (product: Product): void => {
      const cartItem: CartItem = {
        id: `${product.id}-${Date.now()}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        salePrice: product.salePrice,
        image: product.image,
        quantity: 1,
      };
      addItem(cartItem);
    },
    [addItem]
  );

  const getTotalItems = useCallback((): number => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const getSubtotal = useCallback((): number => {
    return items.reduce((sum, item) => {
      const price = item.salePrice ?? item.price;
      return sum + price * item.quantity;
    }, 0);
  }, [items]);

  const getTax = useCallback((): number => {
    return getSubtotal() * 0.1;
  }, [getSubtotal]);

  const getShipping = useCallback((): number => {
    const subtotal = getSubtotal();
    if (subtotal === 0) return 0;
    if (subtotal > 100) return 0;
    return 10;
  }, [getSubtotal]);

  const getTotal = useCallback((): number => {
    return getSubtotal() + getTax() + getShipping();
  }, [getSubtotal, getTax, getShipping]);

  return {
    items,
    addToCart,
    removeItem,
    removeItemByProductId,
    updateQuantity,
    clearCart,
    isOpen,
    openCart,
    closeCart,
    getTotalItems,
    getSubtotal,
    getTax,
    getShipping,
    getTotal,
  };
};
