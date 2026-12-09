import { Icon } from "@/components/common/Icon";
import { money } from "@/utils/format";

const PAYMENT_METHODS = ["신용 · 체크카드", "간편결제"];

type PaymentSectionProps = {
  payment: string;
  total: number;
  discountAmount: number;
  canPay: boolean;
  onPrevious: () => void;
  onPaymentChange: (payment: string) => void;
  onPay: () => void;
};

export function PaymentSection({
  payment,
  total,
  discountAmount,
  canPay,
  onPrevious,
  onPaymentChange,
  onPay,
}: PaymentSectionProps) {
  return (
    <section className="checkout-section checkout-payment">
      <h2>결제 방법</h2>
      <div className="payment-options">
        {PAYMENT_METHODS.map((value) => (
          <button
            key={value}
            className={payment === value ? "chosen" : ""}
            onClick={() => onPaymentChange(value)}
          >
            <Icon name={value === "간편결제" ? "touch" : "card"} size={30} />
            {value}
            {payment === value && <Icon name="check" size={18} />}
          </button>
        ))}
      </div>
      <div className="checkout-totals">
        <div className="summary-line">
          <span>주문 금액</span>
          <b>{money(total)}원</b>
        </div>
        <div className="summary-line savings">
          <span>할인 금액</span>
          <b>−{money(discountAmount)}원</b>
        </div>
        <div className="total-line">
          <strong>총 결제 금액</strong>
          <span>
            <b>{money(total - discountAmount)}</b>원
          </span>
        </div>
        <button className="pay-button" disabled={!canPay} onClick={onPay}>
          결제하기
          <Icon name="arrow" size={23} />
        </button>
      </div>
      <div className="checkout-section-actions">
        <button className="outline" onClick={onPrevious}>
          <Icon name="back" size={18} /> 이전
        </button>
      </div>
      <p className="fine-print">이 화면은 체험용이며 실제 금액이 청구되지 않습니다.</p>
    </section>
  );
}
