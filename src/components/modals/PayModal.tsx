import { Icon } from "@/components/common/Icon";
import { money } from "@/utils/format";
import { Modal } from "./Modal";

type PayModalProps = {
  payment: string;
  amount: number;
  onBack: () => void;
  onConfirm: () => void;
};

export function PayModal({ payment, amount, onBack, onConfirm }: PayModalProps) {
  return (
    <Modal variant="simple-modal" labelledBy="pay-title">
      <div className="dialog-icon">
        <Icon name="card" size={38} />
      </div>
      <h2 id="pay-title">{payment}로 결제합니다</h2>
      <p className="payment-amount">
        {money(amount)}
        <small>원</small>
      </p>
      <p>
        실제 결제 없이 주문 완료 화면을 체험합니다.
        <br />
        결제 정보는 입력하거나 수집하지 않습니다.
      </p>
      <div className="dialog-actions">
        <button className="outline" onClick={onBack}>
          돌아가기
        </button>
        <button className="primary" onClick={onConfirm}>
          체험 결제 완료
        </button>
      </div>
    </Modal>
  );
}
