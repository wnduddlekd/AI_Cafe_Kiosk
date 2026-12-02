import type { CartItem, ServiceMode } from "@/types";
import { DrinkImage } from "@/components/common/DrinkImage";
import { TemperatureLabel } from "@/components/common/TemperatureLabel";
import { money, sizeLabel } from "@/utils/format";
import { itemPrice } from "@/utils/pricing";

type OrderReviewProps = {
  mode: ServiceMode | null;
  cart: CartItem[];
  onEditItem: (item: CartItem) => void;
};

export function OrderReview({ mode, cart, onEditItem }: OrderReviewProps) {
  return (
    <section className="checkout-section checkout-order">
      <h2>
        주문 내역 <small>{mode}</small>
      </h2>
      {cart.map((item) => (
        <div className="review-item" key={item.key}>
          <DrinkImage image={item.product.image} small />
          <div className="review-item-details">
            <strong>{item.product.name}</strong>
            <p>
              <TemperatureLabel value={item.temperature} /> · {sizeLabel(item.size)}
              {item.shot ? " · 샷 추가" : ""} · {item.quantity}잔
            </p>
            <div className="review-item-actions">
              <b>{money(itemPrice(item) * item.quantity)}원</b>
              <button className="text-button" onClick={() => onEditItem(item)}>
                변경
              </button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
