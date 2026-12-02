import type { Recognition } from "@/types";

type SpeechWindow = {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

/** 브라우저가 지원하는 SpeechRecognition 생성자 (미지원이면 undefined) */
export function getSpeechRecognition() {
  const w = window as unknown as SpeechWindow;
  return w.SpeechRecognition || w.webkitSpeechRecognition;
}
