export interface ProductEntry {
  slug: string;
  badge: string;
  category: string;
  name: string;
  description: string;
  usage: string;
  keyFocus: string[];
  href: string;
  imageSrc?: string;
  imageAlt?: string;
}

export const PRODUCTS_DATA: ProductEntry[] = [
  {
    slug: "restorative-barrier-cream",
    badge: "Skin Barrier",
    category: "Barrier Care",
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
    imageAlt: "AL Beauty Honey Lip Balm Skincare — Restorative Barrier Cream",
  },
  {
    slug: "clarifying-botanical-serum",
    badge: "Clarifying",
    category: "Acne & Clarity",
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
    imageSrc: "/images/products/clarifying-botanical-serum.jpg",
    imageAlt: "AL Beauty Clarifying Botanical Serum",
  },
  {
    slug: "nourishing-scalp-elixir",
    badge: "Trichology",
    category: "Hair & Scalp",
    name: "Nourishing Scalp Elixir",
    description:
      "Trichological follicle revitalization formula designed for thinning hair and dry, stressed scalps.",
    usage:
      "Part hair into sections and massage gently into the scalp 2–3 times weekly prior to washing.",
    keyFocus: [
      "Nourishes scalp micro-environment",
      "Lightweight, non-greasy absorption",
      "Complements internal hair-care treatment",
    ],
    href: "/products/nourishing-scalp-elixir",
    imageSrc: "/images/products/nourishing-scalp-elixir.webp",
    imageAlt:
      "AL Beauty Nourishing Scalp Elixir — Anti Dandruff Shampoo with Tea Tree, Witch Hazel, and Rosemary",
  },
  {
    slug: "radiance-antioxidant-essence",
    badge: "Illuminating",
    category: "Daily Protection",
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
];

export function getProductBySlug(slug: string): ProductEntry | undefined {
  return PRODUCTS_DATA.find((p) => p.slug === slug);
}
