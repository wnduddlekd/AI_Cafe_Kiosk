import { useEffect, useRef, useState } from "react";
import type { CartItem, ChatMessage, Product, Recognition } from "@/types";
import { findProducts } from "@/utils/findProducts";
import { sizeLabel } from "@/utils/format";
import { getSpeechRecognition } from "@/utils/speech";

type AddItem = (
  product: Product,
  temp: string,
  drinkSize: string,
  extraShot: boolean,
  qty: number,
  oldKey?: string | null,
) => void;

type Options = {
  cart: CartItem[];
  addItem: AddItem;
  removeItem: (key: string) => void;
};

const KOREAN_QUANTITIES: Record<string, number> = {
  한: 1,
  하나: 1,
  두: 2,
  둘: 2,
  세: 3,
  셋: 3,
  네: 4,
  넷: 4,
  다섯: 5,
  여섯: 6,
  일곱: 7,
  여덟: 8,
  아홉: 9,
  열: 10,
  일: 1,
  이: 2,
  삼: 3,
  사: 4,
  오: 5,
  육: 6,
  칠: 7,
  팔: 8,
  구: 9,
  십: 10,
};

function parseQuantity(text: string): number | undefined {
  const match = text.match(
    /(\d+|하나|한|둘|두|셋|세|넷|네|다섯|여섯|일곱|여덟|아홉|열|일|이|삼|사|오|육|칠|팔|구|십)(?:잔|개)/,
  );
  if (!match) return undefined;
  const quantity = KOREAN_QUANTITIES[match[1]] ?? Number(match[1]);
  return Number.isSafeInteger(quantity) && quantity > 0 ? quantity : undefined;
}

/** AI 음성 주문: 음성 인식 세션 관리 + 발화 해석(메뉴 담기/변경/삭제) */
export function useVoiceOrder({ cart, addItem, removeItem }: Options) {
  const [voice, setVoice] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [interimTranscript, setInterimTranscript] = useState("");

  const userTranscript = useRef<HTMLDivElement | null>(null);
  const recognition = useRef<Recognition | null>(null);
  const voiceEnabled = useRef(false);
  const recognitionRunning = useRef(false);
  const restartTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const speechResultTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalTranscript = useRef("");
  const beginRecognition = useRef<() => void>(() => {});
  const speechAction = useRef<(text: string) => void>(() => {});

  // 언마운트 시 인식 세션 정리
  useEffect(
    () => () => {
      voiceEnabled.current = false;
      if (restartTimer.current) clearTimeout(restartTimer.current);
      if (speechResultTimer.current) clearTimeout(speechResultTimer.current);
      recognition.current?.stop();
    },
    [],
  );

  // 주문 내역 자동 스크롤
  useEffect(() => {
    if (voice && userTranscript.current)
      userTranscript.current.scrollTop = userTranscript.current.scrollHeight;
  }, [messages, interimTranscript, voice]);

  function reply(text: string) {
    setMessages((current) => [...current, { role: "ai", text }]);
  }

  function flushFinalTranscript() {
    if (speechResultTimer.current) clearTimeout(speechResultTimer.current);
    speechResultTimer.current = null;
    const text = finalTranscript.current.trim();
    finalTranscript.current = "";
    if (text) speechAction.current(text);
  }

  function scheduleFinalTranscript() {
    if (speechResultTimer.current) clearTimeout(speechResultTimer.current);
    speechResultTimer.current = setTimeout(flushFinalTranscript, 1000);
  }

  function stop() {
    voiceEnabled.current = false;
    recognitionRunning.current = false;
    if (restartTimer.current) clearTimeout(restartTimer.current);
    if (speechResultTimer.current) clearTimeout(speechResultTimer.current);
    speechResultTimer.current = null;
    finalTranscript.current = "";
    recognition.current?.stop();
    setVoice(false);
    setListening(false);
    setSpeaking(false);
    setInterimTranscript("");
  }

  /** 세션 종료 + 대화 내용 초기화 (처음 화면으로 돌아갈 때) */
  function reset() {
    stop();
    setMessages([]);
  }

  function start() {
    setVoice(true);
    startListening();
  }

  speechAction.current = (text: string) => {
    setMessages((current) => [...current, { role: "user", text }]);
    setInterimTranscript("");
    const normalized = text.replace(/\s/g, "");
    const namedProducts = findProducts(normalized);
    const target =
      cart.find((item) => namedProducts.some((product) => product.id === item.product.id)) ??
      cart[cart.length - 1];
    if (/바꿔|변경|아니|줄여|늘려/.test(text)) {
      if (!target) {
        reply("먼저 원하시는 메뉴를 말씀해 주세요.");
        return;
      }
      const qty =
        parseQuantity(normalized) ??
        (/늘려/.test(text)
          ? target.quantity + 1
          : /줄여/.test(text)
            ? Math.max(1, target.quantity - 1)
            : target.quantity);
      const temp = /아이스|차갑/.test(text)
        ? "ICE"
        : /따뜻|뜨겁|핫/.test(text)
          ? "HOT"
          : target.temperature;
      const nextSize = /큰|라지/.test(text)
        ? "Large"
        : /기본|레귤러|작은|미디엄|미디움/.test(text)
          ? "Regular"
          : target.size;
      const nextShot = /샷/.test(text) ? !/빼|없이/.test(text) : target.shot;
      const replacement = namedProducts.find((product) => product.id !== target.product.id);
      const product = replacement ?? target.product;
      addItem(product, temp, nextSize, nextShot, qty, target.key);
      const coldOnlyNotice =
        product.coldOnly && /따뜻|뜨겁|핫/.test(text)
          ? `${product.name}는 따뜻한 음료가 없어 차갑게 변경했어요.`
          : null;
      reply(
        coldOnlyNotice ??
          `${product.name} ${qty}잔, ${product.coldOnly || temp === "ICE" ? "차갑게" : "따뜻하게"}, ${sizeLabel(nextSize)}${nextShot ? ", 샷 추가" : ""}로 변경했어요.`,
      );
      return;
    }
    if (/삭제|빼줘|취소/.test(text)) {
      const removeTarget =
        cart.find((item) => normalized.includes(item.product.name.replace(/\s/g, ""))) ??
        cart[cart.length - 1];
      if (removeTarget) {
        removeItem(removeTarget.key);
        reply(`${removeTarget.product.name}를 주문에서 뺐어요.`);
      } else reply("아직 담긴 메뉴가 없어요.");
      return;
    }
    const matches = findProducts(normalized);
    if (!matches.length) {
      reply("메뉴를 찾지 못했어요. “아이스 아메리카노 한 잔”처럼 말씀해 주세요.");
      return;
    }
    const qty = parseQuantity(normalized) ?? 1;
    const requestedWarm = /따뜻|뜨겁|핫/.test(text);
    const drinkSize = /라지|큰/.test(text) ? "Large" : "Regular";
    const extraShot = /샷추가/.test(normalized);
    const additions = matches.map((product) => {
      const temperature = product.coldOnly || !requestedWarm ? "ICE" : "HOT";
      const existingItem = cart.find(
        (item) =>
          item.product.id === product.id &&
          item.temperature === temperature &&
          item.size === drinkSize &&
          item.shot === extraShot,
      );
      addItem(product, temperature, drinkSize, extraShot, qty);
      return existingItem
        ? `${product.name} 기존 주문에 ${qty}잔 추가했어요. 총 ${existingItem.quantity + qty}잔이에요.`
        : `${product.name} ${qty}잔 담았어요.`;
    });
    const coldOnlyNames = matches
      .filter((product) => product.coldOnly)
      .map((product) => product.name);
    const coldOnlyNotice =
      requestedWarm && coldOnlyNames.length
        ? ` ${coldOnlyNames.join(", ")}는 따뜻한 음료가 없어 차갑게 담았어요.`
        : "";
    reply(
      `${additions.join(" ")}${coldOnlyNotice} 더 필요한 게 있으신가요?`,
    );
  };

  function startListening() {
    if (recognitionRunning.current) return;
    const newSession = !voiceEnabled.current;
    const SpeechRecognition = getSpeechRecognition();
    if (!SpeechRecognition) {
      voiceEnabled.current = false;
      reply(
        "이 브라우저는 음성 인식을 지원하지 않아요. 음성 인식을 지원하는 브라우저 또는 터치 주문을 이용해 주세요.",
      );
      return;
    }
    voiceEnabled.current = true;
    const instance = new SpeechRecognition();
    instance.lang = "ko-KR";
    instance.continuous = true;
    instance.interimResults = true;
    instance.onspeechstart = () => {
      if (voiceEnabled.current) setSpeaking(true);
    };
    instance.onspeechend = () => setSpeaking(false);
    instance.onresult = (event) => {
      if (!voiceEnabled.current || recognition.current !== instance) return;
      let final = "";
      let interim = "";
      for (let index = event.resultIndex; index < event.results.length; index++) {
        const result = event.results[index];
        if (result.isFinal) final += result[0].transcript;
        else interim += result[0].transcript;
      }
      if (final.trim()) {
        finalTranscript.current = [finalTranscript.current, final.trim()]
          .filter(Boolean)
          .join(" ");
        scheduleFinalTranscript();
      }
      setInterimTranscript(
        [finalTranscript.current, interim.trim()].filter(Boolean).join(" "),
      );
      setSpeaking(!!interim);
    };
    instance.onerror = (event) => {
      if (event.error === "no-speech" || !voiceEnabled.current || recognition.current !== instance)
        return;
      voiceEnabled.current = false;
      setListening(false);
      setSpeaking(false);
      reply(
        event.error === "not-allowed"
          ? "마이크 사용을 허용해 주세요. 허용 후 AI 음성 주문을 다시 켜 주세요."
          : "마이크 연결을 확인해 주세요. 연결 후 AI 음성 주문을 다시 켜 주세요.",
      );
    };
    instance.onend = () => {
      if (recognition.current !== instance) return;
      setListening(false);
      recognitionRunning.current = false;
      setSpeaking(false);
      setInterimTranscript("");
      if (voiceEnabled.current)
        restartTimer.current = setTimeout(() => beginRecognition.current(), 400);
    };
    recognition.current = instance;
    try {
      instance.start();
      recognitionRunning.current = true;
      setListening(true);
      if (newSession)
        reply("안녕하세요. 원하시는 메뉴를 말씀해 주세요. 주문 변경도 편하게 말씀하시면 돼요.");
    } catch {
      voiceEnabled.current = false;
      recognitionRunning.current = false;
      setListening(false);
      reply("마이크를 시작하지 못했어요. 마이크 권한을 확인한 뒤 AI 음성 주문을 다시 켜 주세요.");
    }
  }
  beginRecognition.current = startListening;

  return {
    voice,
    listening,
    speaking,
    messages,
    interimTranscript,
    /** 렌더 시점의 음성 세션 활성 여부 (상태 문구용) */
    sessionEnabled: voiceEnabled.current,
    userTranscript,
    start,
    stop,
    reset,
  };
}

export type VoiceOrder = ReturnType<typeof useVoiceOrder>;
