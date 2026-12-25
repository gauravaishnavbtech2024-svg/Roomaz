import type { Product, ProductCategory } from "@/types/database";

/**
 * ROOMAZ Starter Catalog (15 Household Needs).
 * Replace placeholder prices and image_url paths with your final pricing and photos anytime.
 */
export const PLACEHOLDER_PRODUCTS: Product[] = [
  {
    id: "11111111-1111-4111-8111-111111111001",
    slug: "transparent-self-adhesive-flower-wall-hook",
    title: "Transparent Self-Adhesive Flower Wall Hook (1 Pc)",
    category: "kitchen",
    price_paise: 7900,
    description:
      "Keep keys, kitchen utensils, and daily accessories neatly organized without drilling holes. Features a clear square adhesive pad with a flower-shaped center that blends seamlessly onto smooth tiles, glass, or walls.",
    dimensions: "6 × 6 cm",
    material: "Clear PVC & Stainless Hook",
    image_url: "/images/products/p01-flower-hook.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111002",
    slug: "heavy-duty-waterproof-self-adhesive-wall-hook",
    title: "Heavy-Duty Waterproof Self-Adhesive Wall Hook (1 Pc)",
    category: "kitchen",
    price_paise: 9900,
    description:
      "Strong, punch-free wall hook built for reliable everyday hanging in kitchens, bathrooms, and bedrooms. Moisture-resistant adhesive mounts cleanly on smooth surfaces with no tools or wall damage required.",
    dimensions: "7 × 7 cm",
    material: "Waterproof Acrylic & Steel",
    image_url: "/images/products/p02-heavy-hook.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111003",
    slug: "storenzo-washing-machine-deep-cleaner-tablet",
    title: "Storenzo Washing Machine Deep Cleaner Tablet",
    category: "washroom",
    price_paise: 14900,
    description:
      "Restore your washing machine's freshness with this active-oxygen descaler tablet. Dissolves hidden grime, soap scum, and mineral buildup in drums and pipes while leaving a clean lavender scent. Safe for front-load and top-load washers.",
    dimensions: "Single Tablet",
    material: "Active-Oxygen Descaler",
    image_url: "/images/products/p03-washer-tablet.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111004",
    slug: "glimmerhome-transparent-strong-hold-wall-hook",
    title: "GlimmerHome Transparent Strong-Hold Wall Hook",
    category: "bedroom",
    price_paise: 8900,
    description:
      "Invisible, damage-free hanging solution for light to medium household items. Made from durable plastic with a high-strength adhesive backing for smooth tiles, glass, metal, and painted walls—ideal for rentals.",
    dimensions: "6 × 6 cm",
    material: "Durable ABS & Clear Adhesive",
    image_url: "/images/products/p04-strong-hook.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111005",
    slug: "glimmerhome-crystal-diamond-cabinet-knob",
    title: "GlimmerHome Crystal Diamond Self-Adhesive Cabinet Knob",
    category: "bedroom",
    price_paise: 12900,
    description:
      "Upgrade cabinets, drawers, and wardrobes in seconds with this sparkling diamond-cut crystal knob. Tool-free peel-and-stick installation delivers an instant touch of elegance without screws or drilling.",
    dimensions: "4 × 4 × 3.5 cm",
    material: "Faceted Crystal & Adhesive Base",
    image_url: "/images/products/p05-crystal-knob.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111006",
    slug: "writable-self-adhesive-rectangular-label-stickers",
    title: "Writable Self-Adhesive Rectangular Label Stickers",
    category: "kitchen",
    price_paise: 11900,
    description:
      "Organize pantry jars, storage bins, and office files effortlessly. Strong adhesive paper sticks securely to smooth surfaces, offering ample rectangular space for clear handwriting or printed labels.",
    dimensions: "7.5 × 3.5 cm per label",
    material: "Matte Writable Adhesive Paper",
    image_url: "/images/products/p06-label-stickers.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111007",
    slug: "instant-screw-fit-zipper-repair-kit",
    title: "Instant Screw-Fit Zipper Repair Kit with Pull Cord",
    category: "bedroom",
    price_paise: 13900,
    description:
      "Fix broken zippers on jackets, backpacks, and luggage in minutes. Includes a molded slider, threaded screw, nut, and sturdy pull cord for a secure, tool-free repair that saves your favorite gear.",
    dimensions: "Universal Fit",
    material: "Zinc Alloy & Nylon Cord",
    image_url: "/images/products/p07-zipper-kit.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111008",
    slug: "velvabloom-waterproof-disposable-shower-cap",
    title: "VelvaBloom Waterproof Disposable Shower Cap (1 Pc)",
    category: "washroom",
    price_paise: 4900,
    description:
      "Keep hair dry and protected during showers, spa treatments, or travel. Individually wrapped for hygiene, this clear waterproof cap features a soft, stretchy elastic band for a comfortable fit on all hair lengths.",
    dimensions: "Free Size",
    material: "Waterproof PE & Elastic",
    image_url: "/images/products/p08-shower-cap.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111009",
    slug: "phobia-child-proof-electric-socket-safety-covers",
    title: "PHOBIA Child-Proof Electric Socket Safety Covers",
    category: "bedroom",
    price_paise: 15900,
    description:
      "Protect curious little hands from electrical hazards with these snug-fitting plug protectors. Crafted from durable, non-toxic ABS plastic for Indian sockets, they are easy for adults to transfer and remove.",
    dimensions: "Standard Indian Socket Fit",
    material: "Non-Toxic ABS Plastic",
    image_url: "/images/products/p09-socket-covers.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111010",
    slug: "wonder-fresh-fast-acting-drain-cleaner-powder",
    title: "Wonder Fresh Fast-Acting Drain Cleaner Powder (50g)",
    category: "washroom",
    price_paise: 12900,
    description:
      "Clear stubborn sink and bathroom clogs fast. This 50g powder formula rapidly dissolves grease, hair, food scraps, and soap residue while eliminating foul odors. Safe for standard home plumbing and septic tanks.",
    dimensions: "50 g Pack",
    material: "Fast-Acting Drain Formula",
    image_url: "/images/products/p10-drain-cleaner.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111011",
    slug: "freshaura-twin-door-draft-stopper-36-inch",
    title: "FreshAura Twin Door Draft Stopper – 36 Inch",
    category: "bedroom",
    price_paise: 24900,
    description:
      "Block drafts, dust, noise, and pests with this double-sided 36-inch under-door seal. Easily trimmable to fit your door, its washable fabric glides smoothly over tiles, wood, and carpet to help lower energy bills.",
    dimensions: "36 Inch (Trimmable)",
    material: "Washable Fabric & Foam Core",
    image_url: "/images/products/p11-draft-stopper.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111012",
    slug: "soft-fabric-peel-and-stick-toilet-seat-cover-pads",
    title: "Soft Fabric Peel-and-Stick Toilet Seat Cover Pads (1 Pair)",
    category: "washroom",
    price_paise: 17900,
    description:
      "Add instant warmth and cushioned comfort to your bathroom with this light blue toilet seat pad pair. Features a soft textured fabric top, curved two-piece fit, and easy peel-off adhesive backing.",
    dimensions: "Universal Curved Pair",
    material: "Soft Textured Fabric",
    image_url: "/images/products/p12-seat-pads.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111013",
    slug: "no-drill-adhesive-towel-rod-holder-wall-mount",
    title: "No-Drill Adhesive Towel Rod Holder & Wall Mount",
    category: "washroom",
    price_paise: 29900,
    description:
      "Hang towels and bath accessories neatly without drilling into tiles. Features a strong, damage-free adhesive mount with a sleek towel rod and utility hooks—perfect for compact bathrooms, kitchens, and rental homes.",
    dimensions: "40 × 7 cm",
    material: "Powder-Coated Aluminum & Adhesive",
    image_url: "/images/products/p13-towel-rod.svg",
    in_stock: true,
    featured: true,
  },
  {
    id: "11111111-1111-4111-8111-111111111014",
    slug: "automatic-blue-toilet-bowl-cleaner-tablets-10-pack",
    title: "Automatic Blue Toilet Bowl Cleaner Tablets (10 Pack)",
    category: "washroom",
    price_paise: 19900,
    description:
      "Keep your toilet sparkling clean and fresh with every flush. Simply drop one tablet into the tank to fight stains, limescale, and hard water rings while deodorizing with a clean blue tint—lasts for months.",
    dimensions: "10 Tablets Pack",
    material: "Concentrated Descaling Tablets",
    image_url: "/images/products/p14-toilet-tablets.svg",
    in_stock: true,
    featured: false,
  },
  {
    id: "11111111-1111-4111-8111-111111111015",
    slug: "biodegradable-leak-proof-garbage-bags-45x45",
    title: "Biodegradable Leak-Proof Garbage Bags (45x45 cm)",
    category: "kitchen",
    price_paise: 16900,
    description:
      "Dispose of daily household waste cleanly and responsibly. Sized at 45x45 cm for kitchen, bathroom, and office bins, these tear-resistant, leak-proof bags offer reliable strength with an eco-friendly design.",
    dimensions: "45 × 45 cm",
    material: "Biodegradable Polymer Film",
    image_url: "/images/products/p15-garbage-bags.svg",
    in_stock: true,
    featured: true,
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
