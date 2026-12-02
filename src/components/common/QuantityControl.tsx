import { Icon } from "./Icon";

type QuantityControlProps = {
  quantity: number;
  iconSize: number;
  decreaseLabel: string;
  increaseLabel: string;
  onDecrease: () => void;
  onIncrease: () => void;
  /** true면 수량이 1일 때 줄이기 버튼 비활성화 (옵션 모달용) */
  minOne?: boolean;
  /** 옵션 모달은 <b>, 장바구니는 <span>으로 수량을 표시 */
  bold?: boolean;
};

export function QuantityControl({
  quantity,
  iconSize,
  decreaseLabel,
  increaseLabel,
  onDecrease,
  onIncrease,
  minOne = false,
  bold = false,
}: QuantityControlProps) {
  return (
    <div className="quantity-control">
      <button disabled={minOne && quantity === 1} aria-label={decreaseLabel} onClick={onDecrease}>
        <Icon name="minus" size={iconSize} />
      </button>
      {bold ? <b>{quantity}</b> : <span>{quantity}</span>}
      <button aria-label={increaseLabel} onClick={onIncrease}>
        <Icon name="plus" size={iconSize} />
      </button>
    </div>
  );
}
