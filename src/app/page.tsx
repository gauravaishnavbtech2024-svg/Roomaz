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
      <section className="grid gap-8 border border-[var(--color-line)] bg-white p-7 sm:p-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-olive-700)]">
            ROOMAZ · Room A to Z
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-5xl">
            Quietly functional objects for every room.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            Thoughtfully proportioned essentials for the Kitchen, Bedroom, and
            Washroom—crafted in olive, stone, teak, and organic textiles.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border border-[var(--color-olive-700)] bg-[var(--color-olive-700)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-olive-800)]"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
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
          <div className="mt-10 border border-[var(--color-line)] bg-white p-12 text-center">
            <p className="text-sm text-[var(--color-muted)]">
              No products found in this category yet.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
