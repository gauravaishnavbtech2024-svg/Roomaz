import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";
import type { ProductCategory } from "@/types/database";

const VALID_CATEGORIES = new Set<ProductCategory>(["kitchen", "bedroom", "washroom"]);

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const rawCategory = params.category ?? "all";
  const activeCategory: "all" | ProductCategory = VALID_CATEGORIES.has(
    rawCategory as ProductCategory
  )
    ? (rawCategory as ProductCategory)
    : "all";

  const products = await getProducts({ category: activeCategory });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Architectural Hero */}
      <section className="flex flex-col justify-between gap-6 rounded-xl border border-[var(--color-line)] bg-[var(--color-forest)] p-8 text-white sm:flex-row sm:items-center sm:p-12">
        <div>
          <div className="h-0.5 w-14 bg-[var(--color-copper)]" />
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            Spaces built to endure.
          </h1>
        </div>
        <Link
          href="/products"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-white bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-forest)] transition-colors hover:bg-[var(--color-ivory)] sm:self-center"
        >
          <span>Explore Full Catalog</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Category Filter above Products */}
      <section className="mt-10">
        <Suspense fallback={<div className="h-14 border-y border-[var(--color-line)]" />}>
          <CategoryFilter basePath="/" activeCategory={activeCategory} />
        </Suspense>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="mt-10 rounded-xl border border-[var(--color-line)] bg-white p-12 text-center">
            <p className="text-sm text-[var(--color-muted)]">
              No products found in this category yet.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
