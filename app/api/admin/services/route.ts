import crypto from "node:crypto";
import { privateJson, requireAdmin } from "@/lib/server/auth";
import {
  ensureCatalogSeeded,
  revalidateCatalogPaths,
  SERVICE_DESTINATIONS,
  slugifyText,
} from "@/lib/server/catalog";
import {
  mutateDatabase,
  type PublishStatus,
  type ServiceDestination,
  type ServiceEntryType,
  type ServicePriceType,
} from "@/lib/server/store";
import {
  deleteStoredGalleryImage,
  saveValidatedGalleryImage,
} from "@/lib/server/upload";

const VALID_DESTINATIONS = new Set<string>(
  SERVICE_DESTINATIONS.map((d) => d.value)
);

function parsePrice(
  entryType: ServiceEntryType,
  rawPriceType: string,
  rawPriceAmount: string
): {
  priceType: ServicePriceType;
  priceAmount: number | null;
  error?: string;
} {
  if (entryType === "info") {
    return { priceType: "none", priceAmount: null };
  }
  const priceType: ServicePriceType =
    rawPriceType === "fixed" || rawPriceType === "starts_from"
      ? rawPriceType
      : "none";

  if (priceType === "none") {
    return { priceType: "none", priceAmount: null };
  }

  const parsed = Number(rawPriceAmount);
  if (!rawPriceAmount.trim() || !Number.isFinite(parsed) || parsed < 0 || parsed > 1000000) {
    return {
      priceType,
      priceAmount: null,
      error: "Please enter a valid non-negative price amount.",
    };
  }

  return { priceType, priceAmount: Math.round(parsed) };
}

export async function GET() {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const db = await ensureCatalogSeeded();
  const items = [...db.servicesAndInfo].sort((a, b) => {
    if (a.destination !== b.destination) {
      return a.destination.localeCompare(b.destination);
    }
    return a.order - b.order;
  });

  return privateJson({
    success: true,
    data: { items, destinations: SERVICE_DESTINATIONS },
  });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureCatalogSeeded();

  try {
    const formData = await request.formData();
    const entryType: ServiceEntryType =
      String(formData.get("entryType") ?? "service") === "info"
        ? "info"
        : "service";
    const title = String(formData.get("title") ?? "").trim();
    const shortDescription = String(formData.get("shortDescription") ?? "").trim();
    const fullDetails = String(formData.get("fullDetails") ?? "").trim();
    const destination = String(formData.get("destination") ?? "").trim();
    const imageAlt = String(formData.get("imageAlt") ?? "").trim();
    const existingImageUrl = String(formData.get("imageUrl") ?? "").trim();
    const rawOrder = String(formData.get("order") ?? "").trim();
    const status: PublishStatus =
      String(formData.get("status") ?? "published") === "draft"
        ? "draft"
        : "published";
    const file = formData.get("file");

    if (!title || title.length > 140) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Title is required (max 140 characters).",
          },
        },
        400
      );
    }

    if (!shortDescription || shortDescription.length > 1200) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message:
              entryType === "info"
                ? "Body text is required (max 1200 characters)."
                : "Short description is required (max 1200 characters).",
          },
        },
        400
      );
    }

    if (!VALID_DESTINATIONS.has(destination)) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Please choose a valid destination page.",
          },
        },
        400
      );
    }

    const priceResult = parsePrice(
      entryType,
      String(formData.get("priceType") ?? "none"),
      String(formData.get("priceAmount") ?? "")
    );
    if (priceResult.error) {
      return privateJson(
        {
          success: false,
          error: { code: "VALIDATION_ERROR", message: priceResult.error },
        },
        400
      );
    }

    let imageUrl = existingImageUrl;
    let imageFilename = "";
    let imagekitFileId = "";
    if (file instanceof File && file.size > 0) {
      const saved = await saveValidatedGalleryImage(file, {
        folder: "/nas-clinic/services",
        isPrivate: status === "draft",
      });
      imageUrl = saved.imageUrl;
      imageFilename = saved.filename;
      imagekitFileId = saved.imagekitFileId;
    }

    const parsedOrder = rawOrder ? Number(rawOrder) : NaN;
    const now = new Date().toISOString();

    let created;
    try {
      created = await mutateDatabase((db) => {
        const destItems = db.servicesAndInfo.filter(
          (i) => i.destination === (destination as ServiceDestination)
        );
        const maxOrder = destItems.reduce(
          (max, i) => (i.order > max ? i.order : max),
          -1
        );
        const item = {
          _id: crypto.randomUUID(),
          slug: slugifyText(title),
          entryType,
          title,
          shortDescription,
          fullDetails: fullDetails.slice(0, 3000),
          destination: destination as ServiceDestination,
          imageUrl,
          imageFilename,
          imagekitFileId,
          imageAlt: imageAlt.slice(0, 200) || (imageUrl ? title : ""),
          priceType: priceResult.priceType,
          priceAmount: priceResult.priceAmount,
          order: Number.isFinite(parsedOrder) ? Math.round(parsedOrder) : maxOrder + 1,
          status,
          createdAt: now,
          updatedAt: now,
        };
        db.servicesAndInfo.push(item);
        return item;
      });
    } catch (err) {
      if (imageFilename) await deleteStoredGalleryImage(imageFilename);
      throw err;
    }

    revalidateCatalogPaths();
    return privateJson({ success: true, data: created }, 201);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save entry.";
    return privateJson(
      {
        success: false,
        error: { code: "SAVE_ERROR", message },
      },
      400
    );
  }
}
