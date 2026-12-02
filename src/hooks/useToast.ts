import { useEffect, useState } from "react";

/** 3초 뒤 자동으로 사라지는 토스트 메시지 */
export function useToast(duration = 3000) {
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), duration);
    return () => clearTimeout(timer);
  }, [toast, duration]);

  return { toast, showToast: setToast };
}
