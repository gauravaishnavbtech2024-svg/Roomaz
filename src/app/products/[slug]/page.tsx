import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CATEGORY_LABELS, formatINR } from "@/lib/catalog";
import { getProductBySlug, getSuggestedProducts } from "@/lib/products";
import { ProductActions } from "@/components/ProductActions";
import { ProductCard } from "@/components/ProductCard";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const suggested = await getSuggestedProducts(slug, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
        <Link href="/" className="hover:text-[var(--color-olive-700)]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-[var(--color-olive-700)]"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
      </div>

      {/* Product Title -> Image -> Bold Price -> Description -> Add to Cart / Buy Now */}
      <article className="border border-[var(--color-line)] bg-white p-6 sm:p-10">
        <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          {product.title}
        </h1>

        <div className="mt-6 overflow-hidden border border-[var(--color-line)] bg-[var(--color-olive-50)]">
          <img
            src={product.image_url}
            alt={product.title}
            className="mx-auto aspect-[4/3] w-full max-w-xl object-cover"
          />
        </div>

        <div className="mt-8 border-t border-[var(--color-line)] pt-6">
          <p className="text-3xl font-bold text-[var(--color-ink)] tabular-nums">
            {formatINR(product.price_paise)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            {product.description}
          </p>

          {(product.material || product.dimensions) && (
            <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[var(--color-line)] py-4 text-xs sm:grid-cols-2">
              {product.material && (
                <div>
                  <dt className="uppercase tracking-[0.16em] text-[var(--color-muted)]">
                    Material
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--color-ink)]">
                    {product.material}
                  </dd>
                </div>
              )}
              {product.dimensions && (
                <div>
                  <dt className="uppercase tracking-[0.16em] text-[var(--color-muted)]">
                    Dimensions
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--color-ink)]">
                    {product.dimensions}
                  </dd>
                </div>
              )}
            </dl>
          )}

          <div className="mt-6">
            <ProductActions productId={product.id} slug={product.slug} />
          </div>
        </div>
      </article>

      {/* Suggested Products + Show All button */}
      <section className="mt-16">
        <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--color-ink)]">
            More Products
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 border border-[var(--color-olive-700)] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-olive-700)] transition-colors hover:bg-[var(--color-olive-700)] hover:text-white"
          >
            <span>Show All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {suggested.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
