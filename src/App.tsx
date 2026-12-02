import { useState } from "react";
import type {
  CartItem,
  DiscountType,
  Product,
  ProductOptions,
  ProductSelection,
  Screen,
  ServiceMode,
} from "@/types";
import { Toast } from "@/components/common/Toast";
import { CheckoutScreen } from "@/components/checkout/CheckoutScreen";
import { CompleteScreen } from "@/components/complete/CompleteScreen";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CancelModal } from "@/components/modals/CancelModal";
import { HelpModal } from "@/components/modals/HelpModal";
import { ModeModal } from "@/components/modals/ModeModal";
import { PayModal } from "@/components/modals/PayModal";
import { ProductModal } from "@/components/modals/ProductModal";
import { OrderScreen } from "@/components/order/OrderScreen";
import { WelcomeScreen } from "@/components/welcome/WelcomeScreen";
import { useCart } from "@/hooks/useCart";
import { useModalA11y } from "@/hooks/useModalA11y";
import { useToast } from "@/hooks/useToast";
import { useVoiceOrder } from "@/hooks/useVoiceOrder";
import { discountAmountFor } from "@/utils/pricing";
import { newSelection, selectionFromCartItem } from "@/utils/selection";

export default function App() {
  // 화면 / 주문 방식
  const [screen, setScreen] = useState<Screen>("welcome");
  const [mode, setMode] = useState<ServiceMode | null>(null);
  const [category, setCategory] = useState("추천 메뉴");

  // 모달
  const [modeOpen, setModeOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [selected, setSelected] = useState<ProductSelection | null>(null);
  /** 주문 방식을 고르기 전에 눌렀던 메뉴 (방식 선택 후 이어서 옵션 모달을 연다) */
  const [pendingProduct, setPendingProduct] = useState<Product | null>(null);

  // 결제
  const [discount, setDiscount] = useState<DiscountType>("none");
  const [coupon, setCoupon] = useState("");
  const [payment, setPayment] = useState("신용 · 체크카드");
  const [orderNumber, setOrderNumber] = useState("001");

  const { cart, total, count, addItem, updateQuantity, removeItem, clearCart } = useCart();
  const { toast, showToast } = useToast();
  const voiceOrder = useVoiceOrder({ cart, addItem, removeItem });
  const discountAmount = discountAmountFor(total, discount);

  useModalA11y(
    modeOpen || !!selected || cancelOpen || helpOpen || payOpen,
    () => {
      setModeOpen(false);
      setSelected(null);
      setCancelOpen(false);
      setHelpOpen(false);
      setPayOpen(false);
    },
    [modeOpen, selected, cancelOpen, helpOpen, payOpen],
  );

  function reset() {
    voiceOrder.reset();
    setScreen("welcome");
    clearCart();
    setMode(null);
    setCancelOpen(false);
    setDiscount("none");
    setCoupon("");
    setCategory("추천 메뉴");
    setPendingProduct(null);
  }

  /** 장바구니가 비어 있으면 바로 처음으로, 아니면 취소 확인 모달 */
  const requestExit = () => (cart.length ? setCancelOpen(true) : reset());

  function openProduct(product: Product) {
    if (!mode) {
      setPendingProduct(product);
      setModeOpen(true);
      return;
    }
    setSelected(newSelection(product));
  }

  function chooseMode(value: ServiceMode) {
    setMode(value);
    setModeOpen(false);
    setScreen("order");
    if (pendingProduct) {
      setSelected(newSelection(pendingProduct));
      setPendingProduct(null);
    }
  }

  function editItem(item: CartItem) {
    setSelected(selectionFromCartItem(item));
  }

  function submitProduct(options: ProductOptions) {
    if (!selected) return;
    const { product, editingKey } = selected;
    addItem(product, options.temperature, options.size, options.shot, options.quantity, editingKey);
    setSelected(null);
    showToast(editingKey ? "주문 옵션을 변경했어요." : `${product.name}를 주문 내역에 담았어요.`);
  }

  function goCheckout() {
    voiceOrder.stop();
    setScreen("checkout");
  }

  function confirmPayment() {
    setPayOpen(false);
    setOrderNumber(String(Math.floor(Math.random() * 899) + 101));
    setScreen("complete");
  }

  return (
    <div className={`kiosk ${screen === "welcome" ? "is-welcome" : ""}`}>
      <Header screen={screen} onExit={requestExit} />

      {screen === "welcome" && (
        <WelcomeScreen onChooseMode={chooseMode} onHelp={() => setHelpOpen(true)} />
      )}
      {screen === "order" && (
        <OrderScreen
          mode={mode}
          category={category}
          cart={cart}
          count={count}
          total={total}
          voiceOrder={voiceOrder}
          onCategoryChange={setCategory}
          onChangeMode={() => setModeOpen(true)}
          onSelectProduct={openProduct}
          onClearCart={() => setCancelOpen(true)}
          onEditItem={editItem}
          onRemoveItem={removeItem}
          onQuantity={updateQuantity}
          onCheckout={goCheckout}
        />
      )}
      {screen === "checkout" && (
        <CheckoutScreen
          mode={mode}
          cart={cart}
          total={total}
          discount={discount}
          discountAmount={discountAmount}
          coupon={coupon}
          payment={payment}
          onBack={() => setScreen("order")}
          onEditItem={editItem}
          onDiscountChange={setDiscount}
          onCouponChange={setCoupon}
          onPaymentChange={setPayment}
          onPay={() => setPayOpen(true)}
          onToast={showToast}
        />
      )}
      {screen === "complete" && (
        <CompleteScreen orderNumber={orderNumber} mode={mode} count={count} onHome={reset} />
      )}

      <Footer onHelp={() => setHelpOpen(true)} onCancel={requestExit} />

      {modeOpen && (
        <ModeModal
          onChoose={chooseMode}
          onClose={() => {
            setModeOpen(false);
            setPendingProduct(null);
          }}
        />
      )}
      {selected && (
        <ProductModal
          key={`${selected.product.id}-${selected.editingKey ?? "new"}`}
          selection={selected}
          onClose={() => setSelected(null)}
          onSubmit={submitProduct}
        />
      )}
      {cancelOpen && <CancelModal onContinue={() => setCancelOpen(false)} onCancelOrder={reset} />}
      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}
      {payOpen && (
        <PayModal
          payment={payment}
          amount={total - discountAmount}
          onBack={() => setPayOpen(false)}
          onConfirm={confirmPayment}
        />
      )}
      <Toast message={toast} />
    </div>
  );
}
