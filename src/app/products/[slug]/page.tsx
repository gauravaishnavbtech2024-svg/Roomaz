import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CATEGORY_LABELS, formatINR } from "@/lib/catalog";
import { getProductBySlug, getSuggestedProducts } from "@/lib/products";
import { ProductActions } from "@/components/ProductActions";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";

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
    <div className="mx-auto max-w-5xl px-3.5 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)] sm:mb-6">
        <Link href="/" className="hover:text-[var(--color-copper)]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.category}`}
          className="text-[var(--color-copper)] hover:text-[var(--color-forest)]"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
      </div>

      {/* Product Title -> Image -> Bold Price -> Description -> Add to Cart / Buy Now */}
      <article className="rounded-xl border border-[var(--color-line)] bg-white p-4 sm:p-10">
        <h1 className="font-display text-xl font-bold text-[var(--color-forest)] sm:text-4xl">
          {product.title}
        </h1>

        <ProductGallery
          images={product.images ?? [product.image_url]}
          title={product.title}
        />

        <div className="mt-8 border-t border-[var(--color-line)] pt-6">
          <p className="text-3xl font-bold text-[var(--color-forest)] tabular-nums">
            {formatINR(product.price_paise)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            {product.description}
          </p>

          {(product.material || product.dimensions) && (
            <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[var(--color-line)] py-4 text-xs sm:grid-cols-2">
              {product.material && (
                <div>
                  <dt className="uppercase tracking-[0.14em] text-[var(--color-copper)] font-semibold">
                    Material
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--color-forest)]">
                    {product.material}
                  </dd>
                </div>
              )}
              {product.dimensions && (
                <div>
                  <dt className="uppercase tracking-[0.14em] text-[var(--color-copper)] font-semibold">
                    Dimensions
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--color-forest)]">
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
      <section className="mt-12 sm:mt-16">
        <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
          <h2 className="font-display text-xl font-bold text-[var(--color-forest)] sm:text-2xl">
            More Products
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-forest)] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)] transition-colors hover:bg-[var(--color-forest)] hover:text-white sm:px-4 sm:py-2 sm:text-xs"
          >
            <span>Show All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6 lg:grid-cols-3">
          {suggested.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
