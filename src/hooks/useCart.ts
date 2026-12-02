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
      return existing
        ? remaining.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + qty } : item,
          )
        : [
            ...remaining,
            { key, product, temperature: temp, size: drinkSize, shot: extraShot, quantity: qty },
          ];
    });
  }

  function updateQuantity(key: string, amount: number) {
    setCart((current) =>
      current
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + amount } : item))
        .filter((item) => item.quantity > 0),
    );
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
