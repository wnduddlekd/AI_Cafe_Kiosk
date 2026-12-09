import { useState } from "react";
import type { CartItem, DiscountType, ServiceMode } from "@/types";
import { DiscountSection } from "./DiscountSection";
import { OrderReview } from "./OrderReview";
import { PaymentSection } from "./PaymentSection";

const CHECKOUT_STEPS = [
  { id: "discount", label: "할인쿠폰" },
  { id: "order", label: "주문내역" },
  { id: "payment", label: "결제 방법" },
] as const;

type CheckoutStep = (typeof CHECKOUT_STEPS)[number]["id"];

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
  const [activeStep, setActiveStep] = useState<CheckoutStep>("discount");
  const activeStepIndex = CHECKOUT_STEPS.findIndex((step) => step.id === activeStep);

  return (
    <div className="workspace checkout-workspace">
      <main className="main-content checkout-layout">
        <div className="page-title checkout-page-title">
          <div>
            <h1>주문을 확인해 주세요</h1>
          </div>
          <ol className="checkout-stepper" aria-label="결제 진행 단계">
            {CHECKOUT_STEPS.map((step, index) => (
              <li
                key={step.id}
                className={[
                  activeStep === step.id ? "active" : "",
                  index < activeStepIndex ? "complete" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={activeStep === step.id ? "step" : undefined}
              >
                {step.label}
              </li>
            ))}
          </ol>
        </div>
        <div className="checkout-columns">
          <div
            className={`checkout-step-card checkout-step-card-discount ${activeStep === "discount" ? "active" : "inactive"}`}
          >
            <DiscountSection
              discount={discount}
              coupon={coupon}
              onDiscountChange={onDiscountChange}
              onCouponChange={onCouponChange}
              onToast={onToast}
              onBack={onBack}
              onNext={() => setActiveStep("order")}
            />
            {activeStep !== "discount" && (
              <button
                className="checkout-step-overlay"
                aria-label="할인·쿠폰 확인 단계로 이동"
                onClick={() => setActiveStep("discount")}
              />
            )}
          </div>
          <div
            className={`checkout-step-card checkout-step-card-order ${activeStep === "order" ? "active" : "inactive"}`}
          >
            <OrderReview
              mode={mode}
              cart={cart}
              onEditItem={onEditItem}
              onPrevious={() => setActiveStep("discount")}
              onNext={() => setActiveStep("payment")}
            />
            {activeStep !== "order" && (
              <button
                className="checkout-step-overlay"
                aria-label="주문 내역 확인 단계로 이동"
                onClick={() => setActiveStep("order")}
              />
            )}
          </div>
          <div
            className={`checkout-step-card checkout-step-card-payment ${activeStep === "payment" ? "active" : "inactive"}`}
          >
            <PaymentSection
              payment={payment}
              total={total}
              discountAmount={discountAmount}
              canPay={cart.length > 0}
              onPrevious={() => setActiveStep("order")}
              onPaymentChange={onPaymentChange}
              onPay={onPay}
            />
            {activeStep !== "payment" && (
              <button
                className="checkout-step-overlay"
                aria-label="결제 방법 확인 단계로 이동"
                onClick={() => setActiveStep("payment")}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
