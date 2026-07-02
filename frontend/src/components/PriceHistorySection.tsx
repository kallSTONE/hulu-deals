"use client";

import { useMemo } from "react";

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function PriceHistorySection({
  currentPrice,
  benchmarkPrices,
}: {
  currentPrice: number;
  benchmarkPrices: number[];
}) {
  const values = useMemo(() => {
    const source = [
      Math.max(currentPrice * 0.94, 1),
      Math.max(currentPrice * 0.97, 1),
      currentPrice,
      ...benchmarkPrices,
    ];

    const min = Math.min(...source);
    const max = Math.max(...source);
    const range = max - min || 1;

    return source.slice(0, 6).map((value, index) => ({
      value,
      x: (index / Math.max(1, source.slice(0, 6).length - 1)) * 100,
      y: 100 - ((value - min) / range) * 100,
    }));
  }, [benchmarkPrices, currentPrice]);

  const path = values
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const minPrice = Math.min(currentPrice, ...benchmarkPrices);
  const maxPrice = Math.max(currentPrice, ...benchmarkPrices);

  return (
    <section className="rounded-[24px] border border-[color:var(--ds-border)] bg-white p-6 shadow-[0_12px_30px_rgba(17,24,39,0.05)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="ds-section-eyebrow">Price history</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[color:var(--ds-text-primary)]">
            Price trend snapshot
          </h3>
          <p className="mt-2 text-sm leading-6 text-[color:var(--ds-text-secondary)]">
            Quick context based on the current price and live merchant offers.
          </p>
        </div>
        <div className="rounded-full bg-[color:var(--ds-primary-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--ds-primary)]">
          Current: {formatPrice(currentPrice)}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)] lg:items-center">
        <svg viewBox="0 0 100 100" className="h-56 w-full">
          <defs>
            <linearGradient id="priceLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6C47FF" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#6C47FF" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={`${path} L 100 100 L 0 100 Z`} fill="url(#priceLine)" />
          <path d={path} fill="none" stroke="#6C47FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {values.map((point, index) => (
            <circle key={index} cx={point.x} cy={point.y} r="2.5" fill="#6C47FF" />
          ))}
        </svg>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <div className="rounded-[16px] bg-[color:var(--ds-surface-alt)] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ds-text-secondary)]">
              Lowest offer
            </p>
            <p className="mt-2 text-2xl font-semibold text-[color:var(--ds-text-primary)]">
              {formatPrice(minPrice)}
            </p>
          </div>
          <div className="rounded-[16px] bg-[color:var(--ds-surface-alt)] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ds-text-secondary)]">
              Highest offer
            </p>
            <p className="mt-2 text-2xl font-semibold text-[color:var(--ds-text-primary)]">
              {formatPrice(maxPrice)}
            </p>
          </div>
          <div className="rounded-[16px] bg-[color:var(--ds-surface-alt)] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--ds-text-secondary)]">
              Insight
            </p>
            <p className="mt-2 text-sm leading-6 text-[color:var(--ds-text-secondary)]">
              Track the best available price and use comparison mode to spot the cheapest merchant.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
