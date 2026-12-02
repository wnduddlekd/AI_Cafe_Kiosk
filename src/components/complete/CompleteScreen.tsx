import type { ServiceMode } from "@/types";
import { Icon } from "@/components/common/Icon";

type CompleteScreenProps = {
  orderNumber: string;
  mode: ServiceMode | null;
  count: number;
  onHome: () => void;
};

export function CompleteScreen({ orderNumber, mode, count, onHome }: CompleteScreenProps) {
  return (
    <main className="complete-page">
      <div className="complete-check">
        <Icon name="check" size={44} />
      </div>
      <h1>주문이 완료되었어요</h1>
      <p>정성을 담아 맛있게 준비해 드릴게요.</p>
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
        <small>체험 주문으로 실제 결제 및 매장 접수는 이루어지지 않습니다.</small>
      </div>
      <button className="primary" onClick={onHome}>
        <Icon name="home" size={22} /> 처음 화면으로
      </button>
    </main>
  );
}
