import { useState } from "react";
import type { ProductOptions, ProductSelection } from "@/types";
import { DrinkImage } from "@/components/common/DrinkImage";
import { Icon } from "@/components/common/Icon";
import { QuantityControl } from "@/components/common/QuantityControl";
import { money, sizeLabel } from "@/utils/format";
import { unitPrice } from "@/utils/pricing";
import { Modal } from "./Modal";

type ProductModalProps = {
  selection: ProductSelection;
  onClose: () => void;
  onSubmit: (options: ProductOptions) => void;
};

export function ProductModal({ selection, onClose, onSubmit }: ProductModalProps) {
  const { product, editingKey } = selection;
  const [temperature, setTemperature] = useState(selection.temperature);
  const [size, setSize] = useState(selection.size);
  const [shot, setShot] = useState(selection.shot);
  const [quantity, setQuantity] = useState(selection.quantity);
  const canAddShot = product.category === "커피" || product.category === "디카페인";

  return (
    <Modal variant="product-modal" labelledBy="product-title">
      <button className="modal-close" aria-label="닫기" onClick={onClose}>
        <Icon name="close" />
      </button>
      <div className="modal-product-visual">
        <DrinkImage image={product.image} />
        <h2 id="product-title">{product.name}</h2>
        <strong>{money(product.price)}원</strong>
      </div>
      <div className="product-options">
        <h3>취향에 맞게 골라 주세요</h3>
        <label>온도</label>
        <div className="option-row">
          {(product.coldOnly ? ["ICE"] : ["ICE", "HOT"]).map((value) => (
            <button
              key={value}
              className={temperature === value ? "chosen" : ""}
              onClick={() => setTemperature(value)}
            >
              <span className={value === "ICE" ? "ice-text" : "hot-text"}>
                {value === "ICE" ? "차갑게" : "따뜻하게"}
              </span>
              {temperature === value && <Icon name="check" size={18} />}
            </button>
          ))}
        </div>
        <label>크기</label>
        <div className="option-row">
          {["Regular", "Large"].map((value) => (
            <button
              key={value}
              className={size === value ? "chosen" : ""}
              onClick={() => setSize(value)}
            >
              {sizeLabel(value)}
              {value === "Large" && <small>+500원</small>}
            </button>
          ))}
        </div>
        {canAddShot ? (
          <button className={`shot-option ${shot ? "chosen" : ""}`} onClick={() => setShot(!shot)}>
            <span className="checkbox">{shot && <Icon name="check" size={16} />}</span>샷 추가{" "}
            <small>+500원</small>
          </button>
        ) : null}
        <div className="option-quantity">
          <span>수량</span>
          <QuantityControl
            bold
            minOne
            quantity={quantity}
            iconSize={18}
            decreaseLabel="수량 줄이기"
            increaseLabel="수량 늘리기"
            onDecrease={() => setQuantity(quantity - 1)}
            onIncrease={() => setQuantity(quantity + 1)}
          />
        </div>
        <button
          className="primary add-to-cart"
          onClick={() => onSubmit({ temperature, size, shot, quantity })}
        >
          <span>{money(unitPrice(product, size, shot) * quantity)}원</span>
          {editingKey ? "변경하기" : "담기"}
          <Icon name="plus" size={21} />
        </button>
      </div>
    </Modal>
  );
}
