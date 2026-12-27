import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_LABELS, formatINR } from "@/lib/catalog";
import type { Product } from "@/types/database";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-line)] bg-white transition-colors hover:border-[var(--color-forest)]"
    >
      <div className="relative aspect-square overflow-hidden bg-[var(--color-ivory)]">
        <Image
          src={product.image_url}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-2 top-2 rounded-md border border-[var(--color-line)] bg-[var(--color-ivory)]/95 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)] sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
          {CATEGORY_LABELS[product.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
        <div>
          <div className="flex items-start justify-between gap-1.5 sm:gap-2">
            <h3 className="font-display text-sm font-bold leading-snug text-[var(--color-forest)] group-hover:text-[var(--color-copper)] transition-colors sm:text-lg">
              {product.title}
            </h3>
            <ArrowUpRight className="mt-0.5 hidden h-4 w-4 shrink-0 text-[var(--color-copper)] opacity-0 transition-opacity group-hover:opacity-100 sm:block" />
          </div>
          <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[var(--color-muted)] sm:mt-2 sm:text-xs">
            {product.description}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[var(--color-line)] pt-2.5 sm:mt-4 sm:pt-3">
          <span className="text-sm font-bold text-[var(--color-forest)] tabular-nums sm:text-base">
            {formatINR(product.price_paise)}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-copper)] sm:text-[11px] sm:tracking-[0.14em]">
            View
          </span>
        </div>
      </div>
    </Link>
  );
}
