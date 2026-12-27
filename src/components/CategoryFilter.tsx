"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { ProductCategory } from "@/types/database";

const CATEGORIES: { value: "all" | ProductCategory; label: string }[] = [
  { value: "all", label: "All Spaces" },
  { value: "kitchen", label: "Kitchen" },
  { value: "bedroom", label: "Bedroom" },
  { value: "washroom", label: "Washroom" },
];

export function CategoryFilter({
  basePath = "/",
  activeCategory = "all",
}: {
  basePath?: string;
  activeCategory?: "all" | ProductCategory;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function selectCategory(category: "all" | ProductCategory) {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const qs = params.toString();
    router.push(qs ? `${basePath}?${qs}` : basePath);
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--color-line)] py-4">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-copper)]">
          Categories
        </span>
        <span className="text-[var(--color-line)]">/</span>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => selectCategory(cat.value)}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                isActive
                  ? "border-[var(--color-forest)] bg-[var(--color-forest)] text-white"
                  : "border-[var(--color-line)] bg-white text-[var(--color-forest)] hover:border-[var(--color-forest)]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
