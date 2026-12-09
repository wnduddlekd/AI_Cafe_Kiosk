import type { CartItem } from "@/types";
import { DrinkImage } from "@/components/common/DrinkImage";
import { Icon } from "@/components/common/Icon";
import { QuantityControl } from "@/components/common/QuantityControl";
import { TemperatureLabel } from "@/components/common/TemperatureLabel";
import { money, sizeLabel } from "@/utils/format";
import { itemPrice } from "@/utils/pricing";

type CartItemRowProps = {
  item: CartItem;
  highlighted: boolean;
  onEdit: (item: CartItem) => void;
  onRemove: (key: string) => void;
  onQuantity: (key: string, amount: number) => void;
};

export function CartItemRow({
  item,
  highlighted,
  onEdit,
  onRemove,
  onQuantity,
}: CartItemRowProps) {
  return (
    <div className={`cart-item ${highlighted ? "is-added" : ""}`}>
      <div className="cart-item-top">
        <DrinkImage image={item.product.image} small />
        <div className="cart-item-info">
          <h3>{item.product.name}</h3>
          <p>
            <TemperatureLabel value={item.temperature} /> · {sizeLabel(item.size)}
            {item.shot && " · 샷 추가"}
          </p>
          <button className="edit-options" onClick={() => onEdit(item)}>
            옵션 변경
          </button>
        </div>
        <button
          className="remove-item"
          aria-label={`${item.product.name} 삭제`}
          onClick={() => onRemove(item.key)}
        >
          <Icon name="close" size={18} />
        </button>
      </div>
      <div className="cart-item-bottom">
        <QuantityControl
          quantity={item.quantity}
          iconSize={16}
          decreaseLabel={`${item.product.name} 수량 줄이기`}
          increaseLabel={`${item.product.name} 수량 늘리기`}
          onDecrease={() => onQuantity(item.key, -1)}
          onIncrease={() => onQuantity(item.key, 1)}
        />
        <strong>
          {money(itemPrice(item) * item.quantity)}
          <small>원</small>
        </strong>
      </div>
    </div>
  );
}
