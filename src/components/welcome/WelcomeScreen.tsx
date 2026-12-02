import type { ServiceMode } from "@/types";
import { Icon } from "@/components/common/Icon";

type WelcomeScreenProps = {
  onChooseMode: (mode: ServiceMode) => void;
  onHelp: () => void;
};

export function WelcomeScreen({ onChooseMode, onHelp }: WelcomeScreenProps) {
  return (
    <main className="welcome-page">
      <img
        className="welcome-background"
        src="/images/coffee-banner.png"
        alt="온유의 아이스 아메리카노와 부드러운 카페라떼"
      />
      <div className="welcome-shade" />
      <div className="welcome-top">
        <div className="brand">
          <span className="brand-symbol">
            <Icon name="coffee" size={30} />
          </span>
          <span>온유</span>
        </div>
        <button className="welcome-help" onClick={onHelp}>
          <Icon name="help" size={21} /> 도움이 필요해요
        </button>
      </div>
      <div className="welcome-content">
        <h1>
          당신의 오늘에,
          <br />
          커피 한 잔의 여유
        </h1>
        <p>
          반가워요, 온유입니다.
          <br />
          어디에서 즐기실지 먼저 골라 주세요.
        </p>
        <div className="welcome-choices">
          <button className="dine-in" onClick={() => onChooseMode("매장 식사")}>
            <Icon name="coffee" size={35} />
            <span>
              <strong>매장에서 먹기</strong>
            </span>
            <Icon name="arrow" size={23} />
          </button>
          <button className="takeaway" onClick={() => onChooseMode("포장")}>
            <Icon name="bag" size={35} />
            <span>
              <strong>포장하기</strong>
            </span>
            <Icon name="arrow" size={23} />
          </button>
        </div>
      </div>
      <div className="welcome-bottom">
        <strong>onyu.</strong>
      </div>
    </main>
  );
}
