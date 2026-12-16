export interface ProductEntry {
  slug: string;
  badge: string;
  category: string;
  collection: "lip-care" | "hair-scalp-care" | "skincare";
  name: string;
  sizeLabel?: string;
  description: string;
  usage: string;
  keyFocus: string[];
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  secondaryImageSrc?: string;
  secondaryImageAlt?: string;
  featuredOnHome?: boolean;
}

export const PRODUCTS_DATA: ProductEntry[] = [
  {
    slug: "rose-lip-balm",
    badge: "SPF 20",
    category: "Lip Care",
    collection: "lip-care",
    name: "Rose Lip Balm",
    sizeLabel: "SPF 20 · Net Wt. 10 g",
    description:
      "Nourishing daily lip care with SPF 20 protection, deep hydration, and lip-brightening botanical care.",
    usage:
      "Apply evenly onto clean lips during the day for moisture and SPF 20 sun protection.",
    keyFocus: [
      "SPF 20 daily lip protection",
      "Deep hydration & lip brightening",
      "Suitable for everyday wear",
    ],
    href: "/products/rose-lip-balm",
    imageSrc: "/images/products/rose-lip-balm.webp",
    imageAlt: "AL Beauty Skincare Rose Lip Balm SPF 20 pink jar and rose box",
    featuredOnHome: true,
  },
  {
    slug: "honey-lip-balm",
    badge: "Nourishing",
    category: "Lip Care",
    collection: "lip-care",
    name: "Honey Lip Balm",
    sizeLabel: "Net Wt. 8 g",
    description:
      "Rich moisturising lip balm formulated for soft, smooth, and deeply nourished lips every day.",
    usage:
      "Smooth a small amount over dry or chapped lips morning and night, or as needed.",
    keyFocus: [
      "Nourishing & moisturising care",
      "Softens & smooths dry lips",
      "Gentle everyday lip ritual",
    ],
    href: "/products/honey-lip-balm",
    imageSrc: "/images/products/honey-lip-balm.webp",
    imageAlt: "AL Beauty Skincare Honey Lip Balm yellow jar and honey packaging",
    featuredOnHome: true,
  },
  {
    slug: "anti-dandruff-shampoo",
    badge: "200 ml",
    category: "Hair & Scalp Care",
    collection: "hair-scalp-care",
    name: "Anti-Dandruff Shampoo, 200 ml",
    sizeLabel: "Net Vol. 200 ml",
    description:
      "Targeted scalp-cleansing shampoo formulated with tea tree, witch hazel, and rosemary to help reduce flakes and soothe an itchy scalp.",
    usage:
      "Apply to wet scalp after Pre-Wash Scalp Oil, massage gently into a lather, leave for 2–3 minutes, and rinse thoroughly.",
    keyFocus: [
      "Tea tree, witch hazel & rosemary",
      "Helps reduce flakes & relieve itchy scalp",
      "Controls dandruff for daily care",
    ],
    href: "/products/anti-dandruff-shampoo",
    imageSrc: "/images/products/anti-dandruff-shampoo.webp",
    imageAlt:
      "AL Beauty Anti-Dandruff Shampoo 200 ml bottle on dark stone with tea tree, witch hazel, and rosemary",
    secondaryImageSrc: "/images/products/anti-dandruff-shampoo-purify.jpg",
    secondaryImageAlt:
      "AL Beauty Anti-Dandruff Shampoo 200 ml PURIFY bottle presentation",
    featuredOnHome: true,
  },
  {
    slug: "pre-wash-scalp-oil",
    badge: "200 ml",
    category: "Hair & Scalp Care",
    collection: "hair-scalp-care",
    name: "Pre-Wash Anti-Dandruff Scalp Oil, 200 ml",
    sizeLabel: "Net Vol. 200 ml",
    description:
      "Lightweight pre-wash scalp oil with comb applicator, enriched with tea tree oil, argan oil, and black seed oil to soothe and nourish the scalp.",
    usage:
      "Use the comb applicator to apply directly along scalp partings before washing, massage gently, and follow with Anti-Dandruff Shampoo.",
    keyFocus: [
      "Tea tree oil, argan oil & black seed oil",
      "Lightweight pre-wash scalp nourishment",
      "Comb applicator for even root distribution",
    ],
    href: "/products/pre-wash-scalp-oil",
    imageSrc: "/images/products/pre-wash-scalp-oil.jpg",
    imageAlt:
      "AL Beauty Pre-Wash Anti-Dandruff Scalp Oil 200 ml amber bottle with comb applicator",
  },
  {
    slug: "clarifying-botanical-serum",
    badge: "Clarifying",
    category: "Acne & Clarity",
    collection: "skincare",
    name: "Clarifying Botanical Serum",
    description:
      "Gentle balancing actives for blemish-prone, oily, and congested skin types without over-drying.",
    usage:
      "Use 2–3 drops in the evening after gentle cleansing, followed by a non-comedogenic moisturiser.",
    keyFocus: [
      "Targets congestion and excess sebum",
      "Botanical-first, barrier-respecting profile",
      "Pairs with clinical acne protocols",
    ],
    href: "/products/clarifying-botanical-serum",
    imageSrc: "/images/products/clarifying-botanical-serum.webp",
    imageAlt: "AL Beauty Clarifying Botanical Serum",
    featuredOnHome: true,
  },
  {
    slug: "radiance-antioxidant-essence",
    badge: "Illuminating",
    category: "Daily Protection",
    collection: "skincare",
    name: "Radiance Antioxidant Essence",
    description:
      "Daily illuminating shield combating environmental stressors and supporting even-toned skin clarity.",
    usage:
      "Apply every morning after cleansing and before broad-spectrum sunscreen.",
    keyFocus: [
      "Antioxidant environmental defence",
      "Supports dullness and uneven tone",
      "Lightweight layering under SPF",
    ],
    href: "/products/radiance-antioxidant-essence",
    imageSrc: "/images/products/radiance-antioxidant-essence.webp",
    imageAlt:
      "AL Beauty Skincare Moisturizing Cream — Radiance Antioxidant Essence",
  },
  {
    slug: "restorative-barrier-cream",
    badge: "Skin Barrier",
    category: "Barrier Care",
    collection: "skincare",
    name: "Restorative Barrier Cream",
    description:
      "Calming ceramide complex and botanical extracts formulated for sensitised and compromised skin barriers.",
    usage:
      "Apply a pea-sized amount morning and evening onto clean, slightly damp skin as recommended during your consultation.",
    keyFocus: [
      "Supports moisture retention",
      "Calms reactive, post-procedure skin",
      "Suitable for sensitive skin types",
    ],
    href: "/products/restorative-barrier-cream",
    imageSrc: "/images/products/restorative-barrier-cream.webp",
  },
];

export function getProductBySlug(slug: string): ProductEntry | undefined {
  return PRODUCTS_DATA.find((p) => p.slug === slug);
}
