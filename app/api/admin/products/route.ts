import crypto from "node:crypto";
import { privateJson, requireAdmin } from "@/lib/server/auth";
import {
  AL_BEAUTY_CATEGORIES,
  ensureCatalogSeeded,
  resolveCollectionFromCategory,
  revalidateCatalogPaths,
  slugifyText,
} from "@/lib/server/catalog";
import { mutateDatabase, type PublishStatus } from "@/lib/server/store";
import {
  deleteStoredGalleryImage,
  saveValidatedGalleryImage,
} from "@/lib/server/upload";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const db = await ensureCatalogSeeded();
  const items = [...db.products].sort((a, b) => a.order - b.order);

  return privateJson({
    success: true,
    data: {
      items,
      categories: AL_BEAUTY_CATEGORIES.map((c) => c.category),
    },
  });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureCatalogSeeded();

  try {
    const formData = await request.formData();
    const name = String(formData.get("name") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim() || "Lip Care";
    const description = String(formData.get("description") ?? "").trim();
    const fullDescription = String(formData.get("fullDescription") ?? "").trim();
    const usage = String(formData.get("usage") ?? "").trim();
    const sizeLabel = String(formData.get("sizeLabel") ?? "").trim();
    const badge = String(formData.get("badge") ?? "").trim() || category;
    const rawKeyFocus = String(formData.get("keyFocus") ?? "").trim();
    const rawPriceAmount = String(formData.get("priceAmount") ?? "").trim();
    const imageAlt = String(formData.get("imageAlt") ?? "").trim();
    const existingImageUrl = String(formData.get("imageUrl") ?? "").trim();
    const featuredOnHome = String(formData.get("featuredOnHome") ?? "false") === "true";
    const status: PublishStatus =
      String(formData.get("status") ?? "published") === "draft"
        ? "draft"
        : "published";
    const file = formData.get("file");

    if (!name || name.length > 140) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Product name is required (max 140 characters).",
          },
        },
        400
      );
    }

    if (!description || description.length > 1000) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Short description is required (max 1000 characters).",
          },
        },
        400
      );
    }

    let priceAmount: number | null = null;
    if (rawPriceAmount) {
      const parsed = Number(rawPriceAmount);
      if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1000000) {
        return privateJson(
          {
            success: false,
            error: {
              code: "VALIDATION_ERROR",
              message: "Please enter a valid non-negative product price.",
            },
          },
          400
        );
      }
      priceAmount = Math.round(parsed);
    }

    let imageUrl = existingImageUrl;
    let imageFilename = "";
    let imagekitFileId = "";
    if (file instanceof File && file.size > 0) {
      const saved = await saveValidatedGalleryImage(file, {
        folder: "/nas-clinic/products",
        isPrivate: status === "draft",
      });
      imageUrl = saved.imageUrl;
      imageFilename = saved.filename;
      imagekitFileId = saved.imagekitFileId;
    }

    const keyFocus = rawKeyFocus
      ? rawKeyFocus
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean)
          .slice(0, 6)
      : [];

    const now = new Date().toISOString();
    let created;
    try {
      created = await mutateDatabase((db) => {
        const baseSlug = slugifyText(name) || `product-${Date.now()}`;
        const existingSlugs = new Set(db.products.map((p) => p.slug));
        let uniqueSlug = baseSlug;
        let counter = 2;
        while (existingSlugs.has(uniqueSlug)) {
          uniqueSlug = `${baseSlug}-${counter++}`;
        }

        const maxOrder = db.products.reduce(
          (max, p) => (p.order > max ? p.order : max),
          -1
        );

        const item = {
          _id: crypto.randomUUID(),
          slug: uniqueSlug,
          name,
          category,
          collection: resolveCollectionFromCategory(category),
          badge: badge.slice(0, 40),
          sizeLabel: sizeLabel.slice(0, 80),
          description,
          fullDescription: (fullDescription || description).slice(0, 3000),
          usage: usage.slice(0, 600),
          keyFocus,
          priceAmount,
          imageUrl,
          imageFilename,
          imagekitFileId,
          imageAlt: imageAlt.slice(0, 200) || (imageUrl ? name : ""),
          featuredOnHome,
          order: maxOrder + 1,
          status,
          createdAt: now,
          updatedAt: now,
        };
        db.products.push(item);
        return item;
      });
    } catch (err) {
      if (imageFilename) await deleteStoredGalleryImage(imageFilename);
      throw err;
    }

    revalidateCatalogPaths(created.slug);
    return privateJson({ success: true, data: created }, 201);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create product.";
    return privateJson(
      {
        success: false,
        error: { code: "SAVE_ERROR", message },
      },
      400
    );
  }
}
