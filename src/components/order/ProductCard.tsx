import type { Product } from "@/types";
import { DrinkImage } from "@/components/common/DrinkImage";
import { money } from "@/utils/format";

type ProductCardProps = {
  product: Product;
  onSelect: (product: Product) => void;
};

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <button className="product-card" onClick={() => onSelect(product)}>
      <DrinkImage image={product.image} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <strong>
            {money(product.price)}
            <span>원</span>
          </strong>
        </div>
      </div>
    </button>
  );
}
