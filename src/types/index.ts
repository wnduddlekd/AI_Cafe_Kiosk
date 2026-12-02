export type Screen = "welcome" | "order" | "checkout" | "complete";
export type ServiceMode = "매장 식사" | "포장";
export type DiscountType = "none" | "senior" | "coupon";

export type Product = {
  id: number;
  name: string;
  price: number;
  image: number;
  category: string;
  description: string;
  aliases?: string[];
  coldOnly?: boolean;
};

export type CartItem = {
  key: string;
  product: Product;
  temperature: string;
  size: string;
  shot: boolean;
  quantity: number;
};

/** 옵션 선택 모달에 넘기는 값 (새로 담기 / 장바구니 항목 수정 공용) */
export type ProductSelection = {
  product: Product;
  temperature: string;
  size: string;
  shot: boolean;
  quantity: number;
  /** 수정 중인 장바구니 항목의 key (새로 담는 경우 null) */
  editingKey: string | null;
};

export type ProductOptions = Pick<ProductSelection, "temperature" | "size" | "shot" | "quantity">;

export type ChatMessage = { role: "ai" | "user"; text: string };

/** 브라우저 Web Speech API 최소 타입 */
export type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult:
    | ((e: {
        resultIndex: number;
        results: {
          length: number;
          [index: number]: { 0: { transcript: string }; isFinal: boolean };
        };
      }) => void)
    | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  onspeechstart: (() => void) | null;
  onspeechend: (() => void) | null;
};
