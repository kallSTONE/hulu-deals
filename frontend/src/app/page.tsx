"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  fetchRecommendations,
  fetchTopSearches,
  fetchTrendingProducts,
} from "@/services/analytics.service";
import { fetchCategories } from "@/services/catalog.service";
import type { Product, Category } from "@/types/catalog";
import { TrustBadges } from "@/components/TrustBadges";
import { designSystem } from "@/styles/design-system";

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

type CategoryIconVariant =
  | "electronics"
  | "home"
  | "fashion"
  | "books"
  | "beauty"
  | "sports"
  | "gaming"
  | "camera"
  | "automotive"
  | "general";

function getCategoryIconVariant(name: string): CategoryIconVariant {
  const value = name.toLowerCase();

  if (
    value.includes("electronic") ||
    value.includes("phone") ||
    value.includes("laptop") ||
    value.includes("computer") ||
    value.includes("tech") ||
    value.includes("audio") ||
    value.includes("tv")
  ) {
    return "electronics";
  }

  if (
    value.includes("home") ||
    value.includes("kitchen") ||
    value.includes("furniture") ||
    value.includes("living")
  ) {
    return "home";
  }

  if (
    value.includes("fashion") ||
    value.includes("clothing") ||
    value.includes("shoes") ||
    value.includes("apparel")
  ) {
    return "fashion";
  }

  if (value.includes("book") || value.includes("read") || value.includes("education")) {
    return "books";
  }

  if (value.includes("beauty") || value.includes("skincare") || value.includes("makeup")) {
    return "beauty";
  }

  if (value.includes("sport") || value.includes("fitness") || value.includes("gym")) {
    return "sports";
  }

  if (value.includes("game") || value.includes("gaming") || value.includes("console")) {
    return "gaming";
  }

  if (value.includes("camera") || value.includes("photo") || value.includes("image")) {
    return "camera";
  }

  if (value.includes("auto") || value.includes("car") || value.includes("vehicle")) {
    return "automotive";
  }

  return "general";
}

function CategoryGlyph({ variant }: { variant: CategoryIconVariant }) {
  const className = "h-4 w-4";

  switch (variant) {
    case "electronics":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="5" width="16" height="11" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      );
    case "home":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9.5V21h14V9.5" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    case "fashion":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m8 7 4-3 4 3 3 1-2 4-2-1v9H7v-9L5 12 3 8l5-1Z" />
        </svg>
      );
    case "books":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2V6a2 2 0 0 1 2-2Z" />
          <path d="M7 4v16" />
          <path d="M9.5 8h7" />
        </svg>
      );
    case "beauty":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.6 4.2L18 9l-4.4 1.4L12 15l-1.6-4.6L6 9l4.4-1.8L12 3Z" />
          <path d="M18.5 14l.8 2.2L21.5 17l-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
        </svg>
      );
    case "sports":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 9v6" />
          <path d="M17 9v6" />
          <path d="M4 12h3" />
          <path d="M17 12h3" />
          <path d="M9 10.5h6v3H9z" />
        </svg>
      );
    case "gaming":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 10h12a4 4 0 0 1 4 4v1.5a2.5 2.5 0 0 1-4.1 1.9l-1.4-1.2a2 2 0 0 0-1.3-.5H8.8a2 2 0 0 0-1.3.5l-1.4 1.2A2.5 2.5 0 0 1 2 15.5V14a4 4 0 0 1 4-4Z" />
          <path d="M8 13h4" />
          <path d="M10 11v4" />
          <path d="M16 12.5h.01" />
          <path d="M18 14h.01" />
        </svg>
      );
    case "camera":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 7h3l2-2h4l2 2h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      );
    case "automotive":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 13 7 8h10l2 5" />
          <path d="M4 13h16v4H4z" />
          <circle cx="7.5" cy="17" r="1.5" />
          <circle cx="16.5" cy="17" r="1.5" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 13a2 2 0 0 1-.6 1.4l-5.9 5.9a2 2 0 0 1-2.8 0L4 14V4h10l6 6a2 2 0 0 1 0 3Z" />
          <circle cx="8.5" cy="8.5" r="1.5" />
        </svg>
      );
  }
}

function CategoryIcon({ name }: { name: string }) {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[color:var(--ds-primary-soft)] text-[color:var(--ds-primary)]">
      <CategoryGlyph variant={getCategoryIconVariant(name)} />
    </span>
  );
}

function ProductStrip({
  title,
  subtitle,
  products,
  loading,
}: {
  title: string;
  subtitle: string;
  products: Product[];
  loading: boolean;
}) {
  return (
    <section className="space-y-4">
      <div>
        <p className="ds-section-eyebrow">{subtitle}</p>
        <h2 className="display-font mt-2 text-3xl font-semibold tracking-tight text-[color:var(--ds-text-primary)]">
          {title}
        </h2>
      </div>
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-56 animate-pulse rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-alt)]"
            />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="text-sm text-[color:var(--ds-text-secondary)]">
          No products yet. Browse the catalog to start building trends.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="rounded-[4px] border border-[color:var(--ds-border)] bg-white p-4 shadow-[0_10px_30px_rgba(17,24,39,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,24,39,0.1)]"
            >
              <div className="aspect-square overflow-hidden rounded-[4px] bg-[color:var(--ds-surface-alt)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    product.image_url ||
                    "https://images.unsplash.com/photo-1513708927688-89046b44c3f9?auto=format&fit=crop&w=600&q=80"
                  }
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 line-clamp-2 text-sm font-semibold text-[color:var(--ds-text-primary)]">
                {product.name}
              </p>
              <p className="mt-1 text-sm font-semibold text-[color:var(--ds-primary)]">
                {formatPrice(product.price)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

function CategoryBar({
  categories,
  loading,
}: {
  categories: Category[];
  loading: boolean;
}) {
  const categoriesPerPage = 8;
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(categories.length / categoriesPerPage));

  useEffect(() => {
    setPage((current) => Math.min(current, totalPages));
  }, [totalPages]);

  const visibleCategories = useMemo(() => {
    const start = (page - 1) * categoriesPerPage;
    return categories.slice(start, start + categoriesPerPage);
  }, [categories, page]);

  const startIndex = categories.length === 0 ? 0 : (page - 1) * categoriesPerPage + 1;
  const endIndex = Math.min(page * categoriesPerPage, categories.length);

  return (
    <section className="mb-6 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        {!loading && totalPages > 1 ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1}
              className="ds-chip disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-[color:var(--ds-text-secondary)]">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={page >= totalPages}
              className="ds-chip disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        ) : null}
      </div>

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-14 rounded-[4px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-alt)] animate-pulse" />
          ))}
        </div>
      ) : categories.length === 0 ? (
        <p className="text-sm text-[color:var(--ds-text-secondary)]">No categories available yet.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {visibleCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${encodeURIComponent(cat.name)}`}
              className="inline-flex min-h-14 items-center gap-3 rounded-[4px] border border-[color:var(--ds-border)] bg-white px-4 py-3 text-left text-sm font-medium text-[color:var(--ds-text-primary)] shadow-[0_10px_30px_rgba(17,24,39,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-[color:var(--ds-primary)] hover:text-[color:var(--ds-primary)]"
            >
              <CategoryIcon name={cat.name} />
              <span className="min-w-0 truncate">{cat.name}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default function HomePage() {
  const [trending, setTrending] = useState<Product[]>([]);
  const [recommended, setRecommended] = useState<Product[]>([]);
  const [topSearches, setTopSearches] = useState<
    Array<{ query: string; count: number }>
  >([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    document.title = "Aggregator Market";
  }, []);

  useEffect(() => {
    let active = true;

    async function loadCategories(): Promise<void> {
      setCategoriesLoading(true);
      try {
        const items = await fetchCategories();
        if (!active) return;
        setCategories(items);
      } catch {
        if (!active) return;
        setCategories([]);
      } finally {
        if (active) setCategoriesLoading(false);
      }
    }

    loadCategories();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function loadHome(): Promise<void> {
      setLoading(true);
      try {
        const [trendingItems, recommendedItems, searches] = await Promise.all([
          fetchTrendingProducts(8),
          fetchRecommendations(undefined, 8),
          fetchTopSearches(),
        ]);

        if (!active) return;
        setTrending(trendingItems);
        setRecommended(recommendedItems);
        setTopSearches(searches);
      } catch {
        if (!active) return;
        setTrending([]);
        setRecommended([]);
        setTopSearches([]);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadHome();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="space-y-10">
      <CategoryBar categories={categories} loading={categoriesLoading} />
      <div className={`${designSystem.surface.hero} overflow-hidden p-8 sm:p-10 lg:p-12`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-center">
          <div className="space-y-6">
            <p className="max-w-2xl text-base leading-7 text-[color:var(--ds-text-secondary)] sm:text-lg">
              Discover live prices, compare trusted merchants, and track the best offer in a clean Nordic-style interface.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className="ds-pill-button ds-button-primary">
                Browse products
              </Link>
              <Link href="/compare" className="ds-pill-button ds-button-secondary">
                Compare now
              </Link>
              <Link href="/dashboard" className="ds-pill-button ds-button-secondary">
                Your dashboard
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[4px] bg-[color:var(--ds-surface-alt)] p-4">
                <p className="text-2xl font-semibold text-[color:var(--ds-text-primary)]">Live</p>
                <p className="mt-1 text-sm text-[color:var(--ds-text-secondary)]">Merchant pricing and availability</p>
              </div>
              <div className="rounded-[4px] bg-[color:var(--ds-surface-alt)] p-4">
                <p className="text-2xl font-semibold text-[color:var(--ds-text-primary)]">Fast</p>
                <p className="mt-1 text-sm text-[color:var(--ds-text-secondary)]">Compare in a few clicks</p>
              </div>
              <div className="rounded-[4px] bg-[color:var(--ds-surface-alt)] p-4">
                <p className="text-2xl font-semibold text-[color:var(--ds-text-primary)]">Trusted</p>
                <p className="mt-1 text-sm text-[color:var(--ds-text-secondary)]">Modern, accessible product UI</p>
              </div>
            </div>
          </div>

          <div className="surface-panel p-6">
            <p className="ds-section-eyebrow">Today&apos;s highlights</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-[4px] bg-white p-4 shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
                <p className="text-sm font-semibold text-[color:var(--ds-text-primary)]">Trending categories</p>
                <p className="mt-1 text-sm text-[color:var(--ds-text-secondary)]">Electronics, home essentials, and fashion</p>
              </div>
              <div className="rounded-[4px] bg-white p-4 shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
                <p className="text-sm font-semibold text-[color:var(--ds-text-primary)]">Best comparisons</p>
                <p className="mt-1 text-sm text-[color:var(--ds-text-secondary)]">Find the lowest merchant price at a glance</p>
              </div>
              <div className="rounded-[4px] bg-white p-4 shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
                <p className="text-sm font-semibold text-[color:var(--ds-text-primary)]">Built for teams</p>
                <p className="mt-1 text-sm text-[color:var(--ds-text-secondary)]">Vendor, admin, and shopper workflows</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TrustBadges />

      <ProductStrip
        title="Trending products"
        subtitle="Most viewed and clicked"
        products={trending}
        loading={loading}
      />

      <ProductStrip
        title="Recommended for you"
        subtitle="Popular picks"
        products={recommended}
        loading={loading}
      />

      {topSearches.length > 0 ? (
        <section className="rounded-[4px] border border-[color:var(--ds-border)] bg-white p-5 shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
          <p className="ds-section-eyebrow">Popular searches</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {topSearches.map((item) => (
              <Link
                key={item.query}
                href={`/products?search=${encodeURIComponent(item.query)}`}
                className="ds-chip"
              >
                {item.query} <span className="text-[color:var(--ds-text-secondary)]">({item.count})</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </section>
  );
}
