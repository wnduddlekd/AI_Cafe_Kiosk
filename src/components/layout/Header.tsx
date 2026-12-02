import type { Screen } from "@/types";
import { Icon } from "@/components/common/Icon";

type HeaderProps = {
  screen: Screen;
  /** 로고/처음으로 클릭 시 (장바구니가 있으면 취소 확인, 없으면 바로 초기화) */
  onExit: () => void;
};

export function Header({ screen, onExit }: HeaderProps) {
  return (
    <header className="header">
      <button className="brand" onClick={onExit} aria-label="온유 커피 처음으로">
        <span className="brand-symbol">
          <Icon name="coffee" size={30} />
        </span>
        <span>온유</span>
      </button>
      <div className="steps">
        <span className={screen === "welcome" || screen === "order" ? "active" : ""}>
          <b>1</b> 메뉴 선택
        </span>
        <i />
        <span className={screen === "checkout" ? "active" : ""}>
          <b>2</b> 주문 및 결제
        </span>
        <i />
        <span className={screen === "complete" ? "active" : ""}>
          <b>3</b> 주문 완료
        </span>
      </div>
      <button className="home-button" onClick={onExit}>
        <Icon name="home" size={20} /> 처음으로
      </button>
    </header>
  );
}
