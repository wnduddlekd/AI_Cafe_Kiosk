import { products } from "@/data/products";

export function findProducts(text: string) {
  const normalize = (value: string) => value.replace(/\s/g, "").replace(/라테/g, "라떼");
  const input = normalize(text);
  const candidates = products.flatMap((product) => {
    const tokens = [product.name, ...(product.aliases ?? [])]
      .map(normalize)
      .filter((token) => input.includes(token));
    return tokens.length ? [{ product, token: tokens.sort((a, b) => b.length - a.length)[0] }] : [];
  });
  return candidates
    .filter(
      (item) =>
        !candidates.some(
          (other) =>
            other.product.id !== item.product.id &&
            other.token.length > item.token.length &&
            other.token.includes(item.token),
        ),
    )
    .map((item) => item.product);
}
