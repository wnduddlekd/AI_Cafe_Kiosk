import type { CartItem, DiscountType, Product } from "@/types";

export const LARGE_SIZE_EXTRA = 500;
export const EXTRA_SHOT_PRICE = 500;

/** 옵션이 반영된 음료 1잔 가격 */
export const unitPrice = (product: Product, size: string, shot: boolean) =>
  product.price + (size === "Large" ? LARGE_SIZE_EXTRA : 0) + (shot ? EXTRA_SHOT_PRICE : 0);

export const itemPrice = (item: CartItem) => unitPrice(item.product, item.size, item.shot);

export const cartTotal = (cart: CartItem[]) =>
  cart.reduce((sum, item) => sum + itemPrice(item) * item.quantity, 0);

export const cartCount = (cart: CartItem[]) => cart.reduce((sum, item) => sum + item.quantity, 0);

export const discountAmountFor = (total: number, discount: DiscountType) =>
  discount === "senior"
    ? Math.round(total * 0.1)
    : discount === "coupon"
      ? Math.min(total, 1000)
      : 0;
