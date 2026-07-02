"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function RecentlyViewed({ excludeId }: { excludeId?: number }) {
  const { items, clear } = useRecentlyViewed();

  const visible = items.filter((item) => item.id !== excludeId);

  if (visible.length === 0) {
    return null;
  }

  return (
    <section className="space-y-3 rounded-[16px] border border-[color:var(--ds-border)] bg-white p-4 shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[color:var(--ds-text-secondary)]">
          Recently viewed
        </p>
        <button
          type="button"
          onClick={clear}
          className="text-xs font-medium text-[color:var(--ds-text-secondary)] transition hover:text-[color:var(--ds-primary)]"
        >
          Clear
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1">
        {visible.map((item) => (
          <Link
            key={item.id}
            href={`/products/${item.id}`}
            className="group flex w-44 shrink-0 flex-col gap-2 rounded-[16px] border border-[color:var(--ds-border)] bg-white p-3 transition hover:-translate-y-0.5 hover:border-[color:var(--ds-primary)]"
          >
            <div className="flex h-24 items-center justify-center overflow-hidden rounded-xl bg-[color:var(--ds-surface-alt)]">
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="h-full w-full object-contain transition group-hover:scale-105"
                />
              ) : (
                <span className="text-xs text-[color:var(--ds-text-secondary)]">
                  No image
                </span>
              )}
            </div>
            <p className="line-clamp-2 text-sm font-medium text-[color:var(--ds-text-primary)]">
              {item.name}
            </p>
            <p className="text-sm font-semibold text-[color:var(--ds-primary)]">
              {formatPrice(item.price)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
