"use client";

import { designSystem } from "@/styles/design-system";

export function SearchBar({
  initialValue = "",
  onSearch,
  loading = false,
  variant = "default",
  placeholder = "Search products, merchants, brands, or categories",
  buttonLabel = "Search",
  showLabel = true,
  className = "",
  inputClassName = "",
  buttonClassName = "",
}: {
  initialValue?: string;
  onSearch: (value: string) => void;
  loading?: boolean;
  variant?: "default" | "compact";
  placeholder?: string;
  buttonLabel?: string;
  showLabel?: boolean;
  className?: string;
  inputClassName?: string;
  buttonClassName?: string;
}) {
  const formClassName =
    variant === "compact"
      ? `flex flex-col gap-2 rounded-[4px] border border-[color:var(--ds-border)] bg-white p-2 shadow-[0_10px_30px_rgba(17,24,39,0.04)] sm:flex-row sm:items-center ${className}`
      : `${designSystem.surface.hero} flex flex-col gap-3 p-4 sm:flex-row sm:items-center ${className}`;

  return (
    <form
      className={formClassName}
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        onSearch(String(formData.get("search") ?? "").trim());
      }}
    >
      <div className="flex-1 space-y-2">
        {showLabel ? <p className={designSystem.typography.eyebrow}>Search</p> : null}
        <input
          name="search"
          defaultValue={initialValue}
          type="search"
          placeholder={placeholder}
          className={`${designSystem.controls.input} ${inputClassName}`}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className={`ds-pill-button ds-button-primary sm:self-end ${buttonClassName}`}
      >
        {loading ? "Searching..." : buttonLabel}
      </button>
    </form>
  );
}