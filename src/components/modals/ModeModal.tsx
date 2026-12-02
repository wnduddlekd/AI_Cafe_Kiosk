import type { ServiceMode } from "@/types";
import { Icon } from "@/components/common/Icon";
import { Modal } from "./Modal";

type ModeModalProps = {
  onChoose: (mode: ServiceMode) => void;
  onClose: () => void;
};

export function ModeModal({ onChoose, onClose }: ModeModalProps) {
  return (
    <Modal variant="mode-modal" labelledBy="mode-title">
      <button className="modal-close" aria-label="닫기" onClick={onClose}>
        <Icon name="close" />
      </button>
      <h2 id="mode-title">어디에서 즐기실 건가요?</h2>
      <p>이용 방법을 선택해 주세요.</p>
      <div className="mode-options">
        <button onClick={() => onChoose("매장 식사")}>
          <div>
            <Icon name="coffee" size={48} />
          </div>
          <h3>매장에서 먹기</h3>
          <Icon name="arrow" />
        </button>
        <button onClick={() => onChoose("포장")}>
          <div>
            <Icon name="bag" size={48} />
          </div>
          <h3>포장하기</h3>
          <Icon name="arrow" />
        </button>
      </div>
    </Modal>
  );
}
