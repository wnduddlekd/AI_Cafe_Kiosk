import { useEffect, useRef, useState } from "react";
import type { CartItem, ServiceMode } from "@/types";
import { Icon } from "@/components/common/Icon";
import { money } from "@/utils/format";
import { CartItemRow } from "./CartItemRow";

type CartPanelProps = {
  cart: CartItem[];
  count: number;
  total: number;
  mode: ServiceMode | null;
  onClear: () => void;
  onEdit: (item: CartItem) => void;
  onRemove: (key: string) => void;
  onQuantity: (key: string, amount: number) => void;
  onCheckout: () => void;
};

export function CartPanel({
  cart,
  count,
  total,
  mode,
  onClear,
  onEdit,
  onRemove,
  onQuantity,
  onCheckout,
}: CartPanelProps) {
  const cartItemsRef = useRef<HTMLDivElement>(null);
  const previousCart = useRef(cart);
  const [highlightedKey, setHighlightedKey] = useState<string | null>(null);

  useEffect(() => {
    const addedItem = cart.find((item) => {
      const previousItem = previousCart.current.find((previous) => previous.key === item.key);
      return !previousItem || item.quantity > previousItem.quantity;
    });
    previousCart.current = cart;
    setHighlightedKey(addedItem?.key ?? null);
    cartItemsRef.current?.scrollTo({
      top: cartItemsRef.current.scrollHeight,
      behavior: "smooth",
    });

    if (!addedItem) return;
    const timeout = setTimeout(() => setHighlightedKey(null), 1000);
    return () => clearTimeout(timeout);
  }, [cart]);

  return (
    <aside className="cart-panel">
      <div className="cart-title">
        <h2>
          <Icon name="bag" size={24} /> 주문 내역 <span>{count}</span>
        </h2>
        {cart.length > 0 && (
          <button className="clear-cart" onClick={onClear}>
            전체 삭제
          </button>
        )}
      </div>
      <div className="cart-mode">
        <span>
          <span className="status-dot" />
          {mode || "메뉴를 선택해 주세요"}
        </span>
      </div>
      <div className="cart-items" ref={cartItemsRef} aria-live="polite">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-bag">
              <Icon name="bag" size={42} />
              <span>+</span>
            </div>
            <h3>아직 담긴 메뉴가 없어요</h3>
          </div>
        ) : (
          cart.map((item) => (
            <CartItemRow
              key={item.key}
              item={item}
              highlighted={item.key === highlightedKey}
              onEdit={onEdit}
              onRemove={onRemove}
              onQuantity={onQuantity}
            />
          ))
        )}
      </div>
      <div className="cart-summary">
        <div className="summary-line">
          <span>선택한 메뉴</span>
          <span>
            총 <b>{count}</b>개
          </span>
        </div>
        <div className="total-line">
          <strong>총 결제 금액</strong>
          <span>
            <b>{money(total)}</b>원
          </span>
        </div>
        <button className="pay-button" disabled={!cart.length} onClick={onCheckout}>
          주문하고 결제하기
          <Icon name="arrow" size={23} />
        </button>
      </div>
    </aside>
  );
}
