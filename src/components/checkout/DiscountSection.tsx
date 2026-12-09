import type { DiscountType } from "@/types";
import { Icon } from "@/components/common/Icon";

const COUPON_CODE = "ONYU1000";

type DiscountSectionProps = {
  discount: DiscountType;
  coupon: string;
  onBack: () => void;
  onNext: () => void;
  onDiscountChange: (discount: DiscountType) => void;
  onCouponChange: (coupon: string) => void;
  onToast: (message: string) => void;
};

export function DiscountSection({
  discount,
  coupon,
  onBack,
  onNext,
  onDiscountChange,
  onCouponChange,
  onToast,
}: DiscountSectionProps) {
  return (
    <section className="checkout-section checkout-discount">
      <h2>할인 · 쿠폰</h2>
      <button
        className={`discount-option ${discount === "senior" ? "chosen" : ""}`}
        onClick={() => onDiscountChange(discount === "senior" ? "none" : "senior")}
      >
        <span>
          <Icon name="leaf" /> 만 65세 이상 할인
        </span>
        <b>10% 할인</b>
        <span className="radio">{discount === "senior" && <span />}</span>
      </button>
      <form
        className="coupon-row"
        onSubmit={(event) => {
          event.preventDefault();
          if (coupon.trim().toUpperCase() === COUPON_CODE) {
            onDiscountChange("coupon");
            onToast("1,000원 쿠폰이 적용되었어요.");
          } else onToast("쿠폰 번호를 확인해 주세요. 체험 쿠폰: ONYU1000");
        }}
      >
        <Icon name="ticket" />
        <input
          aria-label="쿠폰 번호"
          placeholder="쿠폰 번호 (체험: ONYU1000)"
          value={coupon}
          onChange={(event) => onCouponChange(event.target.value)}
        />
        <button className="outline" type="submit">
          적용
        </button>
      </form>
      {discount === "coupon" && (
        <p className="discount-applied">
          <Icon name="check" size={16} /> 1,000원 할인 쿠폰 적용됨{" "}
          <button onClick={() => onDiscountChange("none")}>취소</button>
        </p>
      )}
      <p className="fine-print">할인과 쿠폰은 중복 적용되지 않습니다.</p>
      <div className="checkout-section-actions">
        <button className="outline" onClick={onBack}>
          <Icon name="back" size={18} /> 메뉴 더 담기
        </button>
        <button className="primary" onClick={onNext}>
          주문내역 확인 <Icon name="arrow" size={20} />
        </button>
      </div>
    </section>
  );
}
