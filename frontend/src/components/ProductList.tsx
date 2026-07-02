import type { Product } from "@/types/catalog";
import { ProductCard } from "./ProductCard";
import { designSystem } from "@/styles/design-system";

export function ProductList({
  products,
  loading,
  error,
  compareList,
  onToggleCompare,
  onToggleWishlist,
  wishlistLoadingId,
}: {
  products: Product[];
  loading: boolean;
  error: string | null;
  compareList: number[];
  onToggleCompare: (product: Product) => void;
  onToggleWishlist?: (product: Product) => void;
  wishlistLoadingId?: number | null;
}) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className={`${designSystem.state.skeleton} h-[340px]`}
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[16px] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
        {error}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-[16px] border border-[color:var(--ds-border)] bg-white px-5 py-8 text-center text-[color:var(--ds-text-secondary)] shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
        No products matched the current filters.
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isSelected={compareList.includes(product.id)}
          onToggleCompare={onToggleCompare}
          onToggleWishlist={onToggleWishlist}
          wishlistLoading={wishlistLoadingId === product.id}
        />
      ))}
    </div>
  );
}
