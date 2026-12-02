import type { Product, ServiceMode } from "@/types";
import { Icon } from "@/components/common/Icon";
import { getProductsByCategory } from "@/data/products";
import { CategoryNav } from "./CategoryNav";
import { ProductCard } from "./ProductCard";

type MenuBrowserProps = {
  mode: ServiceMode | null;
  category: string;
  onCategoryChange: (category: string) => void;
  onChangeMode: () => void;
  onSelectProduct: (product: Product) => void;
};

export function MenuBrowser({
  mode,
  category,
  onCategoryChange,
  onChangeMode,
  onSelectProduct,
}: MenuBrowserProps) {
  return (
    <section className="menu-browser" aria-label="메뉴 선택">
      <div className="page-title menu-browser-title">
        <h1>메뉴를 골라 주세요</h1>
        <button className="service-mode" onClick={onChangeMode}>
          <Icon name={mode === "포장" ? "bag" : "coffee"} size={21} />
          {mode}
          <span>변경</span>
        </button>
      </div>
      <CategoryNav category={category} onChange={onCategoryChange} />
      <div className="menu-heading">
        <h2>{category}</h2>
      </div>
      <div className="product-grid">
        {getProductsByCategory(category).map((product) => (
          <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
        ))}
      </div>
    </section>
  );
}
