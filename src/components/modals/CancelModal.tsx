import { Icon } from "@/components/common/Icon";
import { Modal } from "./Modal";

type CancelModalProps = { onContinue: () => void; onCancelOrder: () => void };

export function CancelModal({ onContinue, onCancelOrder }: CancelModalProps) {
  return (
    <Modal variant="simple-modal" labelledBy="cancel-title">
      <div className="dialog-icon">
        <Icon name="bag" size={34} />
      </div>
      <h2 id="cancel-title">주문을 취소할까요?</h2>
      <p>
        담아두신 메뉴가 모두 삭제되고
        <br />
        처음 화면으로 돌아갑니다.
      </p>
      <div className="dialog-actions">
        <button className="outline" onClick={onContinue}>
          계속 주문하기
        </button>
        <button className="primary" onClick={onCancelOrder}>
          주문 취소하기
        </button>
      </div>
    </Modal>
  );
}
