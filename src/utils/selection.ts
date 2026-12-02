import type { CartItem, Product, ProductSelection } from "@/types";

/** 메뉴를 처음 눌렀을 때의 기본 옵션 (카푸치노만 HOT 기본) */
export const newSelection = (product: Product): ProductSelection => ({
  product,
  temperature: product.id === 4 ? "HOT" : "ICE",
  size: "Regular",
  shot: false,
  quantity: 1,
  editingKey: null,
});

/** 장바구니 항목의 옵션 변경용 */
export const selectionFromCartItem = (item: CartItem): ProductSelection => ({
  product: item.product,
  temperature: item.temperature,
  size: item.size,
  shot: item.shot,
  quantity: item.quantity,
  editingKey: item.key,
});
