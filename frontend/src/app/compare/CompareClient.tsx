"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CompareTable } from "@/components/CompareTable";
import { fetchComparisonProducts } from "@/services/catalog.service";
import type { CompareProduct } from "@/types/catalog";
import { designSystem } from "@/styles/design-system";

export default function CompareClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const ids = useMemo(() => {
    const raw = searchParams?.get("ids") || "";

    return raw
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((value) => Number.isFinite(value) && value > 0)
      .slice(0, 4);
  }, [searchParams]);

  const [products, setProducts] = useState<CompareProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Compare Products | Aggregator Market";
  }, []);

  useEffect(() => {
    let active = true;

    async function loadComparison(): Promise<void> {
      if (ids.length === 0) {
        setProducts([]);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetchComparisonProducts(ids);

        if (!active) {
          return;
        }

        setProducts(response);
      } catch (err) {
        if (!active) {
          return;
        }

        setError(
          err instanceof Error ? err.message : "Failed to load comparison data",
        );
        setProducts([]);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadComparison();

    return () => {
      active = false;
    };
  }, [ids]);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const draftIds = String(formData.get("ids") ?? "");

    const normalizedIds = draftIds
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((value) => Number.isFinite(value) && value > 0)
      .slice(0, 4);

    router.push(
      normalizedIds.length > 0
        ? `/compare?ids=${normalizedIds.join(",")}`
        : "/compare",
    );
  }

  return (
    <section className="space-y-6">
      <div className="rounded-[24px] border border-[color:var(--ds-border)] bg-white p-5 shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
        <p className="ds-section-eyebrow">Compare by id</p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[color:var(--ds-text-secondary)] sm:text-base">
          Enter up to four product ids for the same item across different stores to compare price, category, and store information.
        </p>
      </div>

      <form
        key={ids.join(",")}
        className={`${designSystem.surface.hero} flex flex-col gap-3 p-4 sm:flex-row sm:items-center`}
        onSubmit={handleSubmit}
      >
        <input
          name="ids"
          type="text"
          defaultValue={ids.join(",")}
          placeholder="1,2,3,4"
          className={designSystem.controls.input}
        />
        <button
          type="submit"
          className="ds-pill-button ds-button-primary"
        >
          Compare
        </button>
      </form>

      {loading ? (
        <div className="h-[360px] animate-pulse rounded-[16px] border border-[color:var(--ds-border)] bg-[color:var(--ds-surface-alt)]" />
      ) : error ? (
        <div className="rounded-[16px] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
          {error}
        </div>
      ) : (
        <CompareTable products={products} />
      )}
    </section>
  );
}
