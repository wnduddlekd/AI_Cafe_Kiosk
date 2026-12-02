import type { ReactNode } from "react";

type ModalProps = {
  /** modal 뒤에 붙는 변형 클래스 (mode-modal, product-modal, simple-modal) */
  variant: string;
  /** 제목 요소의 id (aria-labelledby) */
  labelledBy: string;
  children: ReactNode;
};

/** 모든 모달이 공유하는 backdrop + dialog 껍데기 */
export function Modal({ variant, labelledBy, children }: ModalProps) {
  return (
    <div className="modal-backdrop">
      <section
        className={`modal ${variant}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        {children}
      </section>
    </div>
  );
}
