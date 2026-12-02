import type { CartItem, DiscountType, ServiceMode } from "@/types";
import { Icon } from "@/components/common/Icon";
import { DiscountSection } from "./DiscountSection";
import { OrderReview } from "./OrderReview";
import { PaymentSection } from "./PaymentSection";

type CheckoutScreenProps = {
  mode: ServiceMode | null;
  cart: CartItem[];
  total: number;
  discount: DiscountType;
  discountAmount: number;
  coupon: string;
  payment: string;
  onBack: () => void;
  onEditItem: (item: CartItem) => void;
  onDiscountChange: (discount: DiscountType) => void;
  onCouponChange: (coupon: string) => void;
  onPaymentChange: (payment: string) => void;
  onPay: () => void;
  onToast: (message: string) => void;
};

/** 주문 확인 · 할인 · 결제 화면 */
export function CheckoutScreen({
  mode,
  cart,
  total,
  discount,
  discountAmount,
  coupon,
  payment,
  onBack,
  onEditItem,
  onDiscountChange,
  onCouponChange,
  onPaymentChange,
  onPay,
  onToast,
}: CheckoutScreenProps) {
  return (
    <div className="workspace checkout-workspace">
      <main className="main-content checkout-layout">
        <div className="page-title">
          <div>
            <h1>주문을 확인해 주세요</h1>
          </div>
          <button className="outline" onClick={onBack}>
            <Icon name="back" size={20} /> 메뉴 더 담기
          </button>
        </div>
        <div className="checkout-columns">
          <OrderReview mode={mode} cart={cart} onEditItem={onEditItem} />
          <DiscountSection
            discount={discount}
            coupon={coupon}
            onDiscountChange={onDiscountChange}
            onCouponChange={onCouponChange}
            onToast={onToast}
          />
          <PaymentSection
            payment={payment}
            total={total}
            discountAmount={discountAmount}
            canPay={cart.length > 0}
            onPaymentChange={onPaymentChange}
            onPay={onPay}
          />
        </div>
      </main>
    </div>
  );
}
