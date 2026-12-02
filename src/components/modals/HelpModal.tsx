import { Icon } from "@/components/common/Icon";
import { Modal } from "./Modal";

export function HelpModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal variant="simple-modal" labelledBy="help-title">
      <div className="dialog-icon">
        <Icon name="help" size={36} />
      </div>
      <h2 id="help-title">천천히, 함께 주문해요</h2>
      <p>
        메뉴를 누르면 온도와 크기를 고를 수 있어요.
        <br />
        말로 주문하려면 AI 주문 버튼을 눌러 주세요.
        <br />
        도움이 더 필요하시면 카운터의 직원을 불러 주세요.
      </p>
      <button className="primary" onClick={onClose}>
        알겠어요
      </button>
    </Modal>
  );
}
