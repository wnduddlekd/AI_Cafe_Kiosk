import type { CartItem, Product, ServiceMode } from "@/types";
import type { VoiceOrder } from "@/hooks/useVoiceOrder";
import { CartPanel } from "./CartPanel";
import { MenuBrowser } from "./MenuBrowser";
import { VoiceOrderPanel } from "./VoiceOrderPanel";

type OrderScreenProps = {
  mode: ServiceMode | null;
  category: string;
  cart: CartItem[];
  count: number;
  total: number;
  voiceOrder: VoiceOrder;
  onCategoryChange: (category: string) => void;
  onChangeMode: () => void;
  onSelectProduct: (product: Product) => void;
  onClearCart: () => void;
  onEditItem: (item: CartItem) => void;
  onRemoveItem: (key: string) => void;
  onQuantity: (key: string, amount: number) => void;
  onCheckout: () => void;
};

/** 메뉴 선택 화면: [음성 주문 + 메뉴 목록] + [장바구니 패널] */
export function OrderScreen({
  mode,
  category,
  cart,
  count,
  total,
  voiceOrder,
  onCategoryChange,
  onChangeMode,
  onSelectProduct,
  onClearCart,
  onEditItem,
  onRemoveItem,
  onQuantity,
  onCheckout,
}: OrderScreenProps) {
  return (
    <div className="workspace">
      <main className="main-content menu-layout">
        <VoiceOrderPanel voiceOrder={voiceOrder} />
        <MenuBrowser
          mode={mode}
          category={category}
          onCategoryChange={onCategoryChange}
          onChangeMode={onChangeMode}
          onSelectProduct={onSelectProduct}
        />
      </main>
      <CartPanel
        cart={cart}
        count={count}
        total={total}
        mode={mode}
        onClear={onClearCart}
        onEdit={onEditItem}
        onRemove={onRemoveItem}
        onQuantity={onQuantity}
        onCheckout={onCheckout}
      />
    </div>
  );
}
