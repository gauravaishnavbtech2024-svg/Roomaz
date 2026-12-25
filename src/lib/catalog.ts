import type { Product, ProductCategory } from "@/types/database";

/**
 * Fallback starter catalog used automatically when Supabase env vars are not yet configured,
 * or before the database is seeded. Replace these items or seed `public.products` in Supabase.
 */
export const PLACEHOLDER_PRODUCTS: Product[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    slug: "kyoto-stoneware-pour-over",
    title: "Kyoto Stoneware Pour-Over Set",
    category: "kitchen",
    price_paise: 249900,
    description:
      "Matte olive-glazed ceramic dripper and carafe crafted for clean morning extraction and architectural counter presence.",
    dimensions: "14 × 14 × 21 cm",
    material: "Kiln-fired Stoneware",
    image_url: "/images/products/kitchen-pourover.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    slug: "monolith-teak-serving-board",
    title: "Monolith Teak Serving Board",
    category: "kitchen",
    price_paise: 189900,
    description:
      "Solid seasoned teak board with chamfered underside grip and subtle juice channel for daily prep or table service.",
    dimensions: "42 × 24 × 2.5 cm",
    material: "Seasoned Burma Teak",
    image_url: "/images/products/kitchen-board.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    slug: "atelier-spice-canister-trio",
    title: "Atelier Ceramic Canister Trio",
    category: "kitchen",
    price_paise: 329900,
    description:
      "Set of three airtight matte stoneware canisters with fitted wooden lids for coffee beans, loose tea, and whole spices.",
    dimensions: "10 × 10 × 13 cm each",
    material: "Stoneware & Beechwood",
    image_url: "/images/products/kitchen-canisters.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111201",
    slug: "linen-architect-duvet-set",
    title: "Linen Architect Duvet Set",
    category: "bedroom",
    price_paise: 649900,
    description:
      "Breathable stonewashed European flax linen duvet cover and two pillow shams in warm chalk white with olive piping.",
    dimensions: "Queen · 228 × 228 cm",
    material: "100% French Flax Linen",
    image_url: "/images/products/bedroom-linen.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111202",
    slug: "olive-ribbed-bedside-carafe",
    title: "Olive Ribbed Bedside Carafe",
    category: "bedroom",
    price_paise: 149900,
    description:
      "Hand-blown borosilicate glass carafe with a nesting tumbler lid that keeps nightstand water dust-free.",
    dimensions: "9 × 9 × 22 cm",
    material: "Borosilicate Glass",
    image_url: "/images/products/bedroom-carafe.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111203",
    slug: "nordic-ash-valet-tray",
    title: "Nordic Ash Bedside Valet Tray",
    category: "bedroom",
    price_paise: 169900,
    description:
      "Milled solid ash catchall with divided compartments for watches, rings, keys, and daily bedside carry.",
    dimensions: "26 × 16 × 2.8 cm",
    material: "Solid Ash Wood",
    image_url: "/images/products/bedroom-valet.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111301",
    slug: "travertine-bath-amenity-set",
    title: "Travertine Bath Amenity Set",
    category: "washroom",
    price_paise: 279900,
    description:
      "Four-piece washroom counter set featuring soap dispenser, tumbler, toothbrush vessel, and slotted soap dish.",
    dimensions: "Tray 28 × 11 cm",
    material: "Honed Resin-Stone",
    image_url: "/images/products/washroom-set.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111302",
    slug: "waffle-weave-organic-towel-pair",
    title: "Waffle-Weave Organic Towel Pair",
    category: "washroom",
    price_paise: 219900,
    description:
      "Quick-drying honeycomb weave bath sheets in deep olive and undyed ivory with reinforced hanging loops.",
    dimensions: "75 × 150 cm (Set of 2)",
    material: "450 GSM Organic Cotton",
    image_url: "/images/products/washroom-towels.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111303",
    slug: "fluted-amber-soap-dispenser",
    title: "Fluted Glass Soap Dispenser",
    category: "washroom",
    price_paise: 119900,
    description:
      "Refillable heavy-base fluted glass pump bottle with matte black stainless collar for hand wash or lotion.",
    dimensions: "8 × 8 × 19 cm",
    material: "Fluted Glass & 304 Steel",
    image_url: "/images/products/washroom-dispenser.svg",
    in_stock: true,
    featured: false,
  },
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  kitchen: "Kitchen",
  bedroom: "Bedroom",
  washroom: "Washroom",
};

export function formatINR(pricePaise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(pricePaise / 100);
}
