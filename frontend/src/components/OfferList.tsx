import type { Offer } from "@/types/catalog";

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function OfferList({ offers }: { offers: Offer[] }) {
  if (offers.length === 0) {
    return (
      <div className="rounded-[16px] border border-[color:var(--ds-border)] bg-white px-5 py-8 text-[color:var(--ds-text-secondary)] shadow-[0_10px_30px_rgba(17,24,39,0.05)]">
        No offers were returned for this product.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {offers.map((offer) => (
        <div
          key={offer.id}
          className="flex flex-col gap-4 rounded-[16px] border border-[color:var(--ds-border)] bg-white p-5 shadow-[0_10px_30px_rgba(17,24,39,0.05)] sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--ds-text-secondary)]">
              Store
            </p>
            <h3 className="mt-1 text-lg font-semibold text-[color:var(--ds-text-primary)]">
              {offer.storeName}
            </h3>
            <p className="mt-1 text-sm text-[color:var(--ds-text-secondary)]">
              Offer price from store #{offer.storeId}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-2xl font-semibold text-[color:var(--ds-primary)]">
              {formatPrice(offer.price)}
            </p>
            <a
              href={offer.url ?? "#"}
              target={offer.url ? "_blank" : undefined}
              rel={offer.url ? "noreferrer" : undefined}
              className="ds-pill-button ds-button-primary"
            >
              Go to Store
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}