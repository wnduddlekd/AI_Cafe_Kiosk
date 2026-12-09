import { useState } from "react";
import type { CartItem, Product } from "@/types";
import { cartCount, cartTotal } from "@/utils/pricing";

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  /** 같은 옵션의 메뉴는 수량을 합치고, oldKey가 있으면 기존 항목을 교체(옵션 변경) */
  function addItem(
    product: Product,
    temp: string,
    drinkSize: string,
    extraShot: boolean,
    qty: number,
    oldKey?: string | null,
  ) {
    if (product.coldOnly) temp = "ICE";
    const key = `${product.id}-${temp}-${drinkSize}-${extraShot}`;
    setCart((current) => {
      const remaining = current.filter((item) => item.key !== oldKey);
      const existing = remaining.find((item) => item.key === key);
      if (!existing) {
        return [
          ...remaining,
          { key, product, temperature: temp, size: drinkSize, shot: extraShot, quantity: qty },
        ];
      }
      return [
        ...remaining.filter((item) => item.key !== key),
        { ...existing, quantity: existing.quantity + qty },
      ];
    });
  }

  function updateQuantity(key: string, amount: number) {
    setCart((current) => {
      const item = current.find((entry) => entry.key === key);
      if (!item) return current;
      const quantity = item.quantity + amount;
      if (quantity <= 0) return current.filter((entry) => entry.key !== key);
      const updatedItem = { ...item, quantity };
      return amount > 0
        ? [...current.filter((entry) => entry.key !== key), updatedItem]
        : current.map((entry) => (entry.key === key ? updatedItem : entry));
    });
  }

  function removeItem(key: string) {
    setCart((current) => current.filter((item) => item.key !== key));
  }

  function clearCart() {
    setCart([]);
  }

  return {
    cart,
    total: cartTotal(cart),
    count: cartCount(cart),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
