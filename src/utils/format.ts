export const money = (value: number) => value.toLocaleString("ko-KR");

export const sizeLabel = (value: string) => (value === "Large" ? "라지 (L)" : "미디엄 (M)");
