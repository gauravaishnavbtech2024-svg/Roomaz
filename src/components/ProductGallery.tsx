"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ProductGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const safeImages = images.length > 0 ? images : ["/images/products/p01-flower-hook.svg"];
  const total = safeImages.length;

  function prev() {
    setActiveIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setActiveIndex((i) => (i + 1) % total);
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null || total <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  }

  return (
    <div className="mt-6">
      {/* Main Sliding Image Stage */}
      <div
        className="relative overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-ivory)]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {safeImages.map((src, idx) => (
            <div key={src} className="relative w-full shrink-0 aspect-[4/3] bg-white">
              <Image
                src={src}
                alt={`${title} — image ${idx + 1}`}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-line)] bg-white/90 text-[var(--color-forest)] shadow-sm transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-white sm:left-3 sm:h-10 sm:w-10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-line)] bg-white/90 text-[var(--color-forest)] shadow-sm transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-white sm:right-3 sm:h-10 sm:w-10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <span className="absolute bottom-3 right-3 rounded-md border border-[var(--color-line)] bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--color-forest)] tabular-nums">
              {activeIndex + 1} / {total}
            </span>
          </>
        )}
      </div>

      {/* Clickable Thumbnail Strip */}
      {total > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((src, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1}`}
                className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-all sm:h-16 sm:w-16 ${
                  isActive
                    ? "border-[var(--color-copper)] ring-1 ring-[var(--color-copper)]"
                    : "border-[var(--color-line)] opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt={`${title} thumbnail ${idx + 1}`}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
