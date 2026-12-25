import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_LABELS, formatINR } from "@/lib/catalog";
import type { Product } from "@/types/database";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col border border-[var(--color-line)] bg-white transition-colors hover:border-[var(--color-olive-700)]"
    >
      <div className="relative aspect-square overflow-hidden bg-[var(--color-olive-50)]">
        <img
          src={product.image_url}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 border border-[var(--color-line)] bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-olive-800)]">
          {CATEGORY_LABELS[product.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base font-semibold leading-snug text-[var(--color-ink)] group-hover:text-[var(--color-olive-700)]">
              {product.title}
            </h3>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-muted)] opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--color-muted)]">
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--color-line)] pt-3">
          <span className="text-base font-bold text-[var(--color-ink)] tabular-nums">
            {formatINR(product.price_paise)}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-olive-700)]">
            View
          </span>
        </div>
      </div>
    </Link>
  );
}
