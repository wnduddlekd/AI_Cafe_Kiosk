import { useEffect } from "react";

/**
 * 모달이 열려 있는 동안: 첫 버튼/입력에 포커스, Tab 포커스 트랩, Esc로 닫기,
 * 닫힐 때 이전 포커스 복원.
 */
export function useModalA11y(isOpen: boolean, onEscape: () => void, deps: unknown[]) {
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
    dialog?.querySelector<HTMLElement>("button, input")?.focus();
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onEscape();
      if (event.key !== "Tab" || !dialog) return;
      const items = dialog.querySelectorAll<HTMLElement>("button:not(:disabled), input");
      const first = items[0],
        last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
      previous?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
