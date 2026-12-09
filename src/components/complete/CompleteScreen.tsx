import type { ServiceMode } from "@/types";
import { Icon } from "@/components/common/Icon";

type CompleteScreenProps = {
  orderNumber: string;
  mode: ServiceMode | null;
  count: number;
  onHome: () => void;
};

export function CompleteScreen({
  orderNumber,
  mode,
  count,
  onHome,
}: CompleteScreenProps) {
  return (
    <main className="complete-page">
      <div className="coffee-brew-scene" role="img" aria-label="드리퍼에서 커피를 내리는 모습">
        <div className="brew-filter-rim" />
        <div className="brew-filter" />
        <span className="brew-grounds" />
        <div className="brew-stream" />
        <span className="brew-drop" />
        <div className="brew-cup">
          <div className="brew-coffee" />
        </div>
        <div className="brew-cup-handle" />
      </div>
      <h1>커피가 내려지고 있어요</h1>
      <p>주문이 접수되었어요. 정성을 담아 준비하고 있어요.</p>
      <div className="order-ticket">
        <span>주문 번호</span>
        <strong>{orderNumber}</strong>
        <div>
          {mode === "매장 식사" ? <Icon name="coffee" /> : <Icon name="bag" />}
          {mode} · 총 {count}개
        </div>
        <p>
          준비가 되면 주문 번호를 불러드릴게요.
          <br />
          픽업대에서 메뉴를 받아 주세요.
        </p>
      </div>
    </main>
  );
}
