import { useState } from "react";
import type { Product, ServiceMode } from "@/types";
import { Icon } from "@/components/common/Icon";
import { getProductsByCategory } from "@/data/products";
import { CategoryNav } from "./CategoryNav";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 6;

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
  const [paging, setPaging] = useState({ category, page: 0 });
  const page = paging.category === category ? paging.page : 0;
  const products = getProductsByCategory(category);
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const visible = products.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const goTo = (next: number) => setPaging({ category, page: next });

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
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
        ))}
      </div>
      <div className="menu-pager">
        <button onClick={() => goTo(page - 1)} disabled={page === 0}>
          <Icon name="back" size={20} />
          이전
        </button>
        <span>
          {page + 1} / {totalPages}
        </span>
        <button onClick={() => goTo(page + 1)} disabled={page >= totalPages - 1}>
          다음
          <Icon name="arrow" size={20} />
        </button>
      </div>
    </section>
  );
}
