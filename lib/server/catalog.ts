import { revalidatePath } from "next/cache";
import { PRODUCTS_DATA } from "@/data/products";
import { getD1Database } from "./d1";
import {
  mutateDatabase,
  readDatabase,
  readPublishedProducts,
  readPublishedServicesByDestination,
  type ClinicDatabase,
  type ProductCollection,
  type ServiceDestination,
  type ServicePriceType,
  type StoredProductItem,
  type StoredServiceInfoItem,
} from "./store";
import { deleteStoredGalleryImage } from "./upload";

export const SERVICE_DESTINATIONS: {
  value: ServiceDestination;
  label: string;
  route: string;
  sectionDescription: string;
}[] = [
    {
      value: "skin-aesthetics",
      label: "Skin & Aesthetics",
      route: "/skin-aesthetics",
      sectionDescription:
        "Appears in the All Skin Services section on /skin-aesthetics.",
    },
    {
      value: "hair-care",
      label: "Hair & Scalp Care",
      route: "/hair-care",
      sectionDescription:
        "Appears in the Hair & Scalp Care treatments section on /hair-care.",
    },
    {
      value: "wellness",
      label: "Women's Wellness",
      route: "/wellness",
      sectionDescription:
        "Appears in the Programme Highlights section on /wellness.",
    },
  ];

export const AL_BEAUTY_CATEGORIES: {
  category: string;
  collection: ProductCollection;
}[] = [
    { category: "Lip Care", collection: "lip-care" },
    { category: "Hair & Scalp Care", collection: "hair-scalp-care" },
    { category: "Acne & Clarity", collection: "skincare" },
    { category: "Skin Barrier", collection: "skincare" },
    { category: "Radiance & Glow", collection: "skincare" },
  ];

export function resolveCollectionFromCategory(
  category: string
): ProductCollection {
  const matched = AL_BEAUTY_CATEGORIES.find(
    (c) => c.category.toLowerCase() === category.trim().toLowerCase()
  );
  if (matched) return matched.collection;
  const lower = category.toLowerCase();
  if (lower.includes("lip")) return "lip-care";
  if (lower.includes("hair") || lower.includes("scalp")) {
    return "hair-scalp-care";
  }
  return "skincare";
}

export function slugifyText(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function formatRupees(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatServicePrice(
  priceType: ServicePriceType,
  priceAmount: number | null
): string | null {
  if (priceType === "none" || priceAmount === null || !Number.isFinite(priceAmount)) {
    return null;
  }
  const formatted = formatRupees(priceAmount);
  return priceType === "starts_from" ? `Starts from ${formatted}` : formatted;
}

function buildInitialServiceSeedItems(now: string): StoredServiceInfoItem[] {
  return [
    {
      _id: "seed-skin-chemical-peels",
      slug: "chemical-peels",
      entryType: "service",
      title: "Chemical peels",
      shortDescription:
        "Controlled clinical exfoliation tailored to your skin type to refine texture, dullness, and superficial marks.",
      fullDetails:
        "Doctor-assessed clinical exfoliation protocols tailored to your skin sensitivity and pigmentation depth.",
      destination: "skin-aesthetics",
      imageUrl: "/images/skin/chemical-peels-card.jpg",
      imageFilename: "",
      imageAlt:
        "Illustration of a brush-applied chemical peel, with skin assessment, peel selection, and aftercare guidance.",
      priceType: "starts_from",
      priceAmount: 999,
      order: 0,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: "seed-skin-acne-care",
      slug: "acne-care",
      entryType: "service",
      title: "Acne care",
      shortDescription:
        "Targeted clinical protocols to calm active breakouts, unclog congested pores, and support clearer skin.",
      fullDetails: "",
      destination: "skin-aesthetics",
      imageUrl: "",
      imageFilename: "",
      imageAlt: "",
      priceType: "none",
      priceAmount: null,
      order: 1,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: "seed-skin-pigmentation-melasma",
      slug: "pigmentation-and-melasma-care",
      entryType: "service",
      title: "Pigmentation and melasma care",
      shortDescription:
        "Doctor-guided care addressing uneven skin tone, sun-induced dark patches, and stubborn melasma.",
      fullDetails: "",
      destination: "skin-aesthetics",
      imageUrl: "",
      imageFilename: "",
      imageAlt: "",
      priceType: "none",
      priceAmount: null,
      order: 2,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: "seed-skin-rejuvenation",
      slug: "skin-rejuvenation",
      entryType: "service",
      title: "Skin rejuvenation",
      shortDescription:
        "Restorative aesthetic care designed to refresh tired, uneven skin and improve overall radiance.",
      fullDetails: "",
      destination: "skin-aesthetics",
      imageUrl: "",
      imageFilename: "",
      imageAlt: "",
      priceType: "none",
      priceAmount: null,
      order: 3,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: "seed-skin-hydration",
      slug: "skin-hydration",
      entryType: "service",
      title: "Skin hydration",
      shortDescription:
        "Barrier-supportive hydration protocols that replenish moisture for soft, supple, comfortable skin.",
      fullDetails: "",
      destination: "skin-aesthetics",
      imageUrl: "",
      imageFilename: "",
      imageAlt: "",
      priceType: "none",
      priceAmount: null,
      order: 4,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: "seed-skin-bb-bridal-glow",
      slug: "bb-bridal-glow-facial",
      entryType: "service",
      title: "BB Bridal Glow Facial",
      shortDescription:
        "Illuminating pre-event facial designed for smooth, radiant-looking skin ahead of special occasions.",
      fullDetails: "",
      destination: "skin-aesthetics",
      imageUrl: "",
      imageFilename: "",
      imageAlt: "",
      priceType: "fixed",
      priceAmount: 2500,
      order: 5,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: "seed-hair-olt",
      slug: "olt-oxygen-laser-therapy",
      entryType: "service",
      title: "OLT (Oxygen Laser Therapy)",
      shortDescription:
        "Targeted low-level laser and oxygen therapy designed to stimulate sluggish hair follicles, improve scalp microcirculation, and support stronger hair roots.",
      fullDetails: "",
      destination: "hair-care",
      imageUrl: "/images/hair/olt-therapy.jpg",
      imageFilename: "",
      imageAlt: "OLT (Oxygen Laser Therapy) helmet device at NAS Clinic",
      priceType: "none",
      priceAmount: null,
      order: 0,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: "seed-hair-mesotherapy",
      slug: "hair-mesotherapy",
      entryType: "service",
      title: "Hair Mesotherapy",
      shortDescription:
        "Micro-targeted delivery of follicle-nourishing nutrients into the scalp to address thinning hair, weak roots, and reduced hair density.",
      fullDetails: "",
      destination: "hair-care",
      imageUrl: "/images/hair/hair-mesotherapy.jpg",
      imageFilename: "",
      imageAlt: "Hair Mesotherapy scalp nourishment procedure at NAS Clinic",
      priceType: "none",
      priceAmount: null,
      order: 1,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: "seed-hair-high-frequency",
      slug: "high-frequency-scalp-comb",
      entryType: "service",
      title: "High Frequency Scalp Comb",
      shortDescription:
        "Gentle thermal high-frequency stimulation that invigorates the scalp, supports dandruff control, and enhances nutrient absorption.",
      fullDetails: "",
      destination: "hair-care",
      imageUrl: "/images/hair/high-frequency-scalp-comb.jpg",
      imageFilename: "",
      imageAlt: "High Frequency Scalp Comb therapy at NAS Clinic",
      priceType: "none",
      priceAmount: null,
      order: 2,
      status: "published",
      createdAt: now,
      updatedAt: now,
    },
  ];
}

function buildInitialProductSeedItems(now: string): StoredProductItem[] {
  return PRODUCTS_DATA.map((product, index) => ({
    _id: `seed-product-${product.slug}`,
    slug: product.slug,
    name: product.name,
    category: product.category,
    collection: product.collection,
    badge: product.badge,
    sizeLabel: product.sizeLabel ?? "",
    description: product.description,
    fullDescription: product.description,
    usage: product.usage,
    keyFocus: [...product.keyFocus],
    priceAmount: null,
    imageUrl: product.imageSrc ?? "",
    imageFilename: "",
    imageAlt: product.imageAlt ?? product.name,
    secondaryImageUrl: product.secondaryImageSrc,
    secondaryImageAlt: product.secondaryImageAlt,
    featuredOnHome: Boolean(product.featuredOnHome),
    order: index,
    status: "published",
    createdAt: now,
    updatedAt: now,
  }));
}

export async function ensureCatalogSeeded(): Promise<ClinicDatabase> {
  const db = await readDatabase();
  if (db.catalogSeeded.servicesV1 && db.catalogSeeded.productsV1) {
    return db;
  }

  const d1 = await getD1Database();
  if (d1) {
    const now = new Date().toISOString();

    const serviceInserts = buildInitialServiceSeedItems(now).map((item) =>
      d1.prepare(`
        INSERT INTO services_and_info (
          id, slug, entry_type, title, short_description, full_details,
          destination, image_url, image_filename, imagekit_file_id,
          image_alt, price_type, price_amount, sort_order, status,
          created_at, updated_at
        )
        SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        WHERE (SELECT services_v1 FROM catalog_seed_state WHERE id = 1) = 0
        ON CONFLICT DO NOTHING
      `).bind(
        item._id, item.slug ?? "", item.entryType, item.title,
        item.shortDescription, item.fullDetails, item.destination,
        item.imageUrl, item.imageFilename, item.imagekitFileId ?? "",
        item.imageAlt, item.priceType, item.priceAmount, item.order,
        item.status, item.createdAt, item.updatedAt
      )
    );

    const productInserts = buildInitialProductSeedItems(now).map((item) =>
      d1.prepare(`
        INSERT INTO products (
          id, slug, name, category, collection, badge, size_label,
          description, full_description, usage_text, key_focus_json,
          price_amount, image_url, image_filename, imagekit_file_id,
          image_alt, secondary_image_url, secondary_image_alt,
          featured_on_home, sort_order, status, created_at, updated_at
        )
        SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        WHERE (SELECT products_v1 FROM catalog_seed_state WHERE id = 1) = 0
        ON CONFLICT DO NOTHING
      `).bind(
        item._id, item.slug, item.name, item.category, item.collection,
        item.badge, item.sizeLabel, item.description, item.fullDescription,
        item.usage, JSON.stringify(item.keyFocus), item.priceAmount,
        item.imageUrl, item.imageFilename, item.imagekitFileId ?? "",
        item.imageAlt, item.secondaryImageUrl ?? "", item.secondaryImageAlt ?? "",
        item.featuredOnHome ? 1 : 0, item.order, item.status,
        item.createdAt, item.updatedAt
      )
    );

    await d1.batch([
      d1.prepare("INSERT OR IGNORE INTO catalog_seed_state (id) VALUES (1)"),
      ...serviceInserts,
      ...productInserts,
      d1.prepare(
        "UPDATE catalog_seed_state SET services_v1 = 1, products_v1 = 1 WHERE id = 1"
      ),
    ]);

    return readDatabase();
  }

  return mutateDatabase((draft) => {
    const now = new Date().toISOString();

    if (!draft.catalogSeeded.servicesV1) {
      const existingIds = new Set(draft.servicesAndInfo.map((item) => item._id));
      for (const item of buildInitialServiceSeedItems(now)) {
        if (!existingIds.has(item._id)) {
          draft.servicesAndInfo.push(item);
        }
      }
      draft.catalogSeeded.servicesV1 = true;
    }

    if (!draft.catalogSeeded.productsV1) {
      const existingSlugs = new Set(draft.products.map((item) => item.slug));
      for (const item of buildInitialProductSeedItems(now)) {
        if (!existingSlugs.has(item.slug)) {
          draft.products.push(item);
        }
      }
      draft.catalogSeeded.productsV1 = true;
    }

    return draft;
  });
}

export async function getPublishedServicesByDestination(
  destination: ServiceDestination
): Promise<StoredServiceInfoItem[]> {
  const items = await readPublishedServicesByDestination(destination);
  if (items.length > 0) return items;
  const db = await ensureCatalogSeeded();
  return db.servicesAndInfo
    .filter((item) => item.destination === destination && item.status === "published")
    .sort((a, b) => a.order - b.order);
}

export async function getPublishedProducts(): Promise<StoredProductItem[]> {
  const items = await readPublishedProducts();
  if (items.length > 0) return items;
  const db = await ensureCatalogSeeded();
  return db.products
    .filter((item) => item.status === "published")
    .sort((a, b) => a.order - b.order);
}

export async function getPublishedProductBySlug(
  slug: string
): Promise<StoredProductItem | undefined> {
  const products = await getPublishedProducts();
  return products.find((p) => p.slug === slug);
}

export async function deleteUploadedImageIfUnused(
  filename: string | undefined,
  imagekitFileId?: string
): Promise<void> {
  if (!filename && !imagekitFileId) return;
  const db = await readDatabase();
  const usedInGallery = db.gallery.some(
    (g) =>
      (filename && g.filename === filename) ||
      (imagekitFileId && g.imagekitFileId === imagekitFileId)
  );
  const usedInServices = db.servicesAndInfo.some(
    (s) =>
      (filename && s.imageFilename === filename) ||
      (imagekitFileId && s.imagekitFileId === imagekitFileId)
  );
  const usedInProducts = db.products.some(
    (p) =>
      (filename && p.imageFilename === filename) ||
      (imagekitFileId && p.imagekitFileId === imagekitFileId)
  );
  if (!usedInGallery && !usedInServices && !usedInProducts) {
    await deleteStoredGalleryImage(filename ?? "", imagekitFileId);
  }
}

export function revalidateCatalogPaths(productSlug?: string): void {
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath("/products");
  revalidatePath("/products/[slug]", "page");
  if (productSlug) {
    revalidatePath(`/products/${productSlug}`);
  }
  revalidatePath("/skin-aesthetics");
  revalidatePath("/hair-care");
  revalidatePath("/wellness");
}
