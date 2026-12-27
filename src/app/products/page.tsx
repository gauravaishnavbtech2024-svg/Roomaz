import { Suspense } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";
import type { ProductCategory } from "@/types/database";

const VALID_CATEGORIES = new Set<ProductCategory>(["kitchen", "bedroom", "washroom"]);

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const rawCategory = params.category ?? "all";
  const activeCategory: "all" | ProductCategory = VALID_CATEGORIES.has(
    rawCategory as ProductCategory
  )
    ? (rawCategory as ProductCategory)
    : "all";
  const query = params.q ?? "";

  const products = await getProducts({
    category: activeCategory,
    query,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-copper)]">
          Full Catalog
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[var(--color-forest)] sm:text-4xl">
          {query ? `Results for “${query}”` : "All ROOMAZ Objects"}
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {products.length} {products.length === 1 ? "item" : "items"} available
        </p>
      </div>

      <Suspense fallback={<div className="h-14 border-y border-[var(--color-line)]" />}>
        <CategoryFilter basePath="/products" activeCategory={activeCategory} />
      </Suspense>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="mt-10 rounded-xl border border-[var(--color-line)] bg-white p-12 text-center">
          <p className="text-sm text-[var(--color-muted)]">
            No products match your current filter or search.
          </p>
        </div>
      )}
    </div>
  );
}
