import { Suspense } from "react";
import CompareClient from "./CompareClient";

export default function ComparePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-[color:var(--ds-border)] bg-white p-8 shadow-[0_20px_50px_rgba(17,24,39,0.08)]">
        <p className="ds-section-eyebrow">Comparison tools</p>
        <h1 className="display-font mt-3 text-5xl font-semibold tracking-tight text-[color:var(--ds-text-primary)]">
          Compare products side by side
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-[color:var(--ds-text-secondary)]">
          Add up to four product ids from the same item family and review prices, stock, ratings, and merchant details in one clean table.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-[360px] animate-pulse rounded-[16px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-alt)]" />
        }
      >
        <CompareClient />
      </Suspense>
    </div>
  );
}
