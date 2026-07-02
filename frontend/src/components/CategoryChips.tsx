"use client";

import { designSystem } from "@/styles/design-system";

export function CategoryChips({
  categories,
  value,
  onChange,
}: {
  categories: Array<{ id: number; name: string }>;
  value: string;
  onChange: (next: string) => void;
}) {
  const chips = [{ id: 0, name: "All categories" }, ...categories];

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((category) => {
        const isActive = value === (category.id === 0 ? "" : category.name);

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onChange(category.id === 0 ? "" : category.name)}
            className={isActive ? designSystem.controls.chipActive : designSystem.controls.chip}
          >
            {category.name}
          </button>
        );
      })}
    </div>
  );
}
