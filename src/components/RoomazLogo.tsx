import React from "react";

interface RoomazLogoProps {
  variant?: "primary" | "white";
  size?: "sm" | "md" | "lg";
  showSymbol?: boolean;
}

/**
 * ROOMAZ Signature Brand Mark & Wordmark
 * Follows Edition 1.0 Brand Identity Guidelines:
 * - Matte-Metal Mobius Ribbon (1.928:1 aspect)
 * - Custom R with sweeping tail + crossbar-free Lambda A + Z
 * - Straight Copper Anchor Bar flush beneath AZ (reversed white on dark surfaces)
 */
export function RoomazLogo({
  variant = "primary",
  size = "md",
  showSymbol = true,
}: RoomazLogoProps) {
  const isWhite = variant === "white";
  const greenFill = isWhite ? "#FFFFFF" : "#123B30";
  const copperFill = isWhite ? "#FFFFFF" : "#A96836";

  const symbolDims =
    size === "sm"
      ? "h-5 w-9 sm:h-6 sm:w-[46px]"
      : size === "lg"
      ? "h-10 w-[76px] sm:h-12 sm:w-[92px]"
      : "h-6 w-[46px] sm:h-7 sm:w-[54px]";

  const wordmarkClass =
    size === "sm"
      ? "w-[88px] sm:w-[112px] h-auto"
      : size === "lg"
      ? "w-[150px] sm:w-[196px] h-auto"
      : "w-[108px] sm:w-[132px] h-auto";

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 select-none">
      {showSymbol && (
        <svg
          viewBox="0 0 700 400"
          className={`${symbolDims} shrink-0`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mobiusGradA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isWhite ? "#FFFFFF" : "#2E5B4C"} />
              <stop offset="55%" stopColor={isWhite ? "#F0F0F0" : "#123B30"} />
              <stop offset="100%" stopColor={isWhite ? "#E2E2E2" : "#09211A"} />
            </linearGradient>
            <linearGradient id="mobiusGradB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isWhite ? "#FFFFFF" : "#6F8376"} />
              <stop offset="50%" stopColor={isWhite ? "#F5F5F5" : "#224B3E"} />
              <stop offset="100%" stopColor={isWhite ? "#DDDDDD" : "#0D2A22"} />
            </linearGradient>
          </defs>
          {/* Upper ribbon sweep */}
          <path
            d="M 105 215 C 95 110, 215 48, 350 96 C 455 133, 565 112, 608 192 C 572 135, 462 155, 352 198 C 228 246, 130 290, 105 215 Z"
            fill="url(#mobiusGradB)"
          />
          {/* Lower ribbon fold */}
          <path
            d="M 92 200 C 120 302, 245 352, 365 304 C 468 262, 575 288, 608 192 C 625 275, 520 348, 365 348 C 215 348, 86 285, 92 200 Z"
            fill="url(#mobiusGradA)"
          />
          {/* Inner twist highlight */}
          <path
            d="M 192 162 C 258 106, 392 108, 494 166 C 425 144, 305 148, 192 162 Z"
            fill={isWhite ? "#FFFFFF" : "#8A9B88"}
            fillOpacity={isWhite ? 0.55 : 0.45}
          />
        </svg>
      )}

      {/* Bespoke ROOMAZ vector wordmark (never retyped as plain text) */}
      <svg
        viewBox="0 0 500 120"
        className={wordmarkClass}
        role="img"
        aria-label="ROOMAZ"
      >
        {/* R with controlled sweeping tail */}
        <path
          d="M 16 18 L 54 18 C 72 18, 82 27, 82 41 C 82 54, 72 62, 58 64 L 84 96 C 95 108, 106 112, 118 110 C 102 117, 85 113, 71 97 L 45 65 L 30 65 L 30 96 L 16 96 Z M 30 29 L 30 54 L 52 54 C 63 54, 68 49, 68 41 C 68 34, 63 29, 52 29 Z"
          fill={greenFill}
        />
        {/* O */}
        <path
          d="M 134 16 C 160 16, 178 33, 178 57 C 178 81, 160 98, 134 98 C 108 98, 90 81, 90 57 C 90 33, 108 16, 134 16 Z M 134 27 C 116 27, 105 40, 105 57 C 105 74, 116 87, 134 87 C 152 87, 163 74, 163 57 C 163 40, 152 27, 134 27 Z"
          fill={greenFill}
        />
        {/* O */}
        <path
          d="M 226 16 C 252 16, 270 33, 270 57 C 270 81, 252 98, 226 98 C 200 98, 182 81, 182 57 C 182 33, 200 16, 226 16 Z M 226 27 C 208 27, 197 40, 197 57 C 197 74, 208 87, 226 87 C 244 87, 255 74, 255 57 C 255 40, 244 27, 226 27 Z"
          fill={greenFill}
        />
        {/* M */}
        <path
          d="M 282 96 L 282 18 L 298 18 L 325 74 L 352 18 L 368 18 L 368 96 L 355 96 L 355 39 L 328 94 L 321 94 L 295 39 L 295 96 Z"
          fill={greenFill}
        />
        {/* Crossbar-free Lambda A (Warm Copper) */}
        <path
          d="M 380 96 L 408 18 L 420 18 L 448 96 L 433 96 L 414 38 L 394 96 Z"
          fill={copperFill}
        />
        {/* Z (Warm Copper) */}
        <path
          d="M 454 18 L 494 18 L 494 27 L 467 85 L 496 85 L 496 96 L 452 96 L 452 87 L 479 29 L 454 29 Z"
          fill={copperFill}
        />
        {/* Straight Copper Anchor Bar Flush Beneath AZ */}
        <rect x="380" y="106" width="116" height="5" fill={copperFill} />
      </svg>
    </span>
  );
}
