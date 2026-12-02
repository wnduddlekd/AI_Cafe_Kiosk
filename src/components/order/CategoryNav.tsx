import { categories } from "@/data/products";

type CategoryNavProps = { category: string; onChange: (category: string) => void };

export function CategoryNav({ category, onChange }: CategoryNavProps) {
  return (
    <nav className="categories" aria-label="메뉴 카테고리">
      {categories.map((item, index) => (
        <button
          key={item}
          className={category === item ? "selected" : ""}
          onClick={() => onChange(item)}
        >
          {index === 0 && <span className="category-star">✦</span>}
          {item}
        </button>
      ))}
    </nav>
  );
}
