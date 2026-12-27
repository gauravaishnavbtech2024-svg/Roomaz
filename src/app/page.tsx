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
    <div className="mx-auto max-w-7xl px-3.5 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Architectural Hero */}
      <section className="flex flex-col justify-between gap-5 rounded-xl border border-[var(--color-line)] bg-[var(--color-forest)] p-6 text-white sm:flex-row sm:items-center sm:p-12">
        <div>
          <div className="h-0.5 w-12 bg-[var(--color-copper)] sm:w-14" />
          <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:mt-4 sm:text-5xl">
            Spaces built to endure.
          </h1>
        </div>
        <Link
          href="/products"
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-white bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)] transition-colors hover:bg-[var(--color-ivory)] sm:self-center sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
        >
          <span>Explore Full Catalog</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Category Filter above Products */}
      <section className="mt-7 sm:mt-10">
        <Suspense fallback={<div className="h-14 border-y border-[var(--color-line)]" />}>
          <CategoryFilter basePath="/" activeCategory={activeCategory} />
        </Suspense>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-3">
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
