"use client";
import type { Category } from "@/types/catalog";
import { designSystem } from "@/styles/design-system";

export function FilterBar({
  categories,
  stores,
  initialCategory = "",
  initialStoreId = "",
  initialMinPrice = "",
  initialMaxPrice = "",
  initialSort = "newest",
  highlightedStoreId,
  onApply,
  onReset,
}: {
  categories: Category[];
  stores: { id: number; name: string }[];
  initialCategory?: string;
  initialStoreId?: string;
  initialMinPrice?: string;
  initialMaxPrice?: string;
  highlightedStoreId?: number | null;
  onApply: (filters: {
    category: string;
    storeId: string;
    minPrice: string;
    maxPrice: string;
    sort: string;
  }) => void;
  initialSort?: string;
  onReset: () => void;
}) {
  return (
    <form
      className={`${designSystem.surface.panel} space-y-4 p-4`}
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        onApply({
          category: String(formData.get("category") ?? ""),
          storeId: String(formData.get("storeId") ?? ""),
          minPrice: String(formData.get("minPrice") ?? ""),
          maxPrice: String(formData.get("maxPrice") ?? ""),
          sort: String(formData.get("sort") ?? "newest"),
        });
      }}
    >
      <div className="space-y-2">
        <p className={designSystem.typography.eyebrow}>Filters</p>
        <h3 className="text-lg font-semibold text-[color:var(--ds-text-primary)]">
          Refine results
        </h3>
      </div>

      <div className="space-y-3">
        <label className="block space-y-2 text-sm font-medium text-[color:var(--ds-text-primary)]">
          Category
          <select
            name="category"
            defaultValue={initialCategory}
            className={designSystem.controls.input}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2 text-sm font-medium text-[color:var(--ds-text-primary)]">
          Store
          <select
            name="storeId"
            defaultValue={initialStoreId}
            className={designSystem.controls.input}
          >
            <option value="">All stores</option>
            {stores.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name}
                {highlightedStoreId && store.id === highlightedStoreId
                  ? " (Your store)"
                  : ""}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <label className="block space-y-2 text-sm font-medium text-[color:var(--ds-text-primary)]">
            Min price
            <input
              name="minPrice"
              defaultValue={initialMinPrice}
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              className={designSystem.controls.input}
            />
          </label>
          <label className="block space-y-2 text-sm font-medium text-[color:var(--ds-text-primary)]">
            Max price
            <input
              name="maxPrice"
              defaultValue={initialMaxPrice}
              type="number"
              min="0"
              step="0.01"
              placeholder="999.00"
              className={designSystem.controls.input}
            />
          </label>
        </div>

        <label className="block space-y-2 text-sm font-medium text-[color:var(--ds-text-primary)]">
          Sort
          <select
            name="sort"
            defaultValue={initialSort}
            className={designSystem.controls.input}
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="rating">Top rated</option>
            <option value="popularity">Most popular</option>
          </select>
        </label>
      </div>

      <div className="flex gap-3">
        <button type="submit" className="ds-pill-button ds-button-primary flex-1">
          Apply filters
        </button>
        <button type="button" onClick={onReset} className="ds-pill-button ds-button-secondary">
          Reset
        </button>
      </div>
    </form>
  );
}
