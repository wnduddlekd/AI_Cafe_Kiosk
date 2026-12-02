import { Icon } from "@/components/common/Icon";

type FooterProps = { onHelp: () => void; onCancel: () => void };

export function Footer({ onHelp, onCancel }: FooterProps) {
  return (
    <footer className="footer">
      <div>
        <button onClick={onHelp}>
          <Icon name="help" size={19} /> 도움이 필요해요
        </button>
        <span className="footer-divider" />
        <button onClick={onCancel}>
          <Icon name="close" size={18} /> 주문 취소
        </button>
      </div>
    </footer>
  );
}
