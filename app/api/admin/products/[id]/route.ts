import { privateJson, requireAdmin } from "@/lib/server/auth";
import {
  deleteUploadedImageIfUnused,
  ensureCatalogSeeded,
  resolveCollectionFromCategory,
  revalidateCatalogPaths,
} from "@/lib/server/catalog";
import { mutateDatabase, type PublishStatus } from "@/lib/server/store";
import {
  deleteStoredGalleryImage,
  saveValidatedGalleryImage,
} from "@/lib/server/upload";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureCatalogSeeded();
  const { id } = await context.params;
  const contentType = request.headers.get("content-type") ?? "";

  try {
    let name: string | undefined;
    let category: string | undefined;
    let description: string | undefined;
    let fullDescription: string | undefined;
    let usage: string | undefined;
    let sizeLabel: string | undefined;
    let badge: string | undefined;
    let keyFocus: string[] | undefined;
    let priceAmount: number | null | undefined;
    let imageAlt: string | undefined;
    let clearImage = false;
    let featuredOnHome: boolean | undefined;
    let status: PublishStatus | undefined;
    let replacementFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      if (formData.has("name")) name = String(formData.get("name") ?? "").trim();
      if (formData.has("category")) {
        category = String(formData.get("category") ?? "").trim() || "Lip Care";
      }
      if (formData.has("description")) {
        description = String(formData.get("description") ?? "").trim();
      }
      if (formData.has("fullDescription")) {
        fullDescription = String(formData.get("fullDescription") ?? "").trim();
      }
      if (formData.has("usage")) usage = String(formData.get("usage") ?? "").trim();
      if (formData.has("sizeLabel")) {
        sizeLabel = String(formData.get("sizeLabel") ?? "").trim();
      }
      if (formData.has("badge")) badge = String(formData.get("badge") ?? "").trim();
      if (formData.has("keyFocus")) {
        const rawKf = String(formData.get("keyFocus") ?? "").trim();
        keyFocus = rawKf
          ? rawKf
              .split(/\r?\n/)
              .map((l) => l.trim())
              .filter(Boolean)
              .slice(0, 6)
          : [];
      }
      if (formData.has("priceAmount")) {
        const rawAmt = String(formData.get("priceAmount") ?? "").trim();
        if (!rawAmt) {
          priceAmount = null;
        } else {
          const parsed = Number(rawAmt);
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
      }
      if (formData.has("imageAlt")) {
        imageAlt = String(formData.get("imageAlt") ?? "").trim();
      }
      if (String(formData.get("clearImage") ?? "") === "true") {
        clearImage = true;
      }
      if (formData.has("featuredOnHome")) {
        featuredOnHome = String(formData.get("featuredOnHome")) === "true";
      }
      if (formData.has("status")) {
        status = String(formData.get("status")) === "draft" ? "draft" : "published";
      }
      const maybeFile = formData.get("file");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        replacementFile = maybeFile;
      }
    } else {
      const body = (await request.json().catch(() => null)) as Record<
        string,
        unknown
      > | null;
      if (!body) {
        return privateJson(
          {
            success: false,
            error: { code: "VALIDATION_ERROR", message: "Invalid request body." },
          },
          400
        );
      }
      if (body.status === "draft" || body.status === "published") {
        status = body.status;
      }
      if (typeof body.featuredOnHome === "boolean") {
        featuredOnHome = body.featuredOnHome;
      }
    }

    if (name !== undefined && (!name || name.length > 140)) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Product name must be between 1 and 140 characters.",
          },
        },
        400
      );
    }

    if (description !== undefined && (!description || description.length > 1000)) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Short description must be between 1 and 1000 characters.",
          },
        },
        400
      );
    }

    let savedReplacement: {
      filename: string;
      imageUrl: string;
      imagekitFileId: string;
    } | null = null;
    if (replacementFile) {
      savedReplacement = await saveValidatedGalleryImage(replacementFile, {
        folder: "/nas-clinic/products",
        isPrivate: status === "draft",
      });
    }

    let previousFilename = "";
    let previousFileId = "";
    const updated = await mutateDatabase((db) => {
      const item = db.products.find((p) => p._id === id);
      if (!item) return null;

      if (name !== undefined) item.name = name;
      if (category !== undefined) {
        item.category = category;
        item.collection = resolveCollectionFromCategory(category);
      }
      if (description !== undefined) item.description = description;
      if (fullDescription !== undefined) {
        item.fullDescription = fullDescription.slice(0, 3000);
      }
      if (usage !== undefined) item.usage = usage.slice(0, 600);
      if (sizeLabel !== undefined) item.sizeLabel = sizeLabel.slice(0, 80);
      if (badge !== undefined && badge) item.badge = badge.slice(0, 40);
      if (keyFocus !== undefined) item.keyFocus = keyFocus;
      if (priceAmount !== undefined) item.priceAmount = priceAmount;
      if (imageAlt !== undefined) item.imageAlt = imageAlt.slice(0, 200);
      if (featuredOnHome !== undefined) item.featuredOnHome = featuredOnHome;
      if (status !== undefined) item.status = status;

      if (savedReplacement) {
        previousFilename = item.imageFilename;
        previousFileId = item.imagekitFileId ?? "";
        item.imageFilename = savedReplacement.filename;
        item.imagekitFileId = savedReplacement.imagekitFileId;
        item.imageUrl = savedReplacement.imageUrl;
      } else if (clearImage) {
        previousFilename = item.imageFilename;
        previousFileId = item.imagekitFileId ?? "";
        item.imageFilename = "";
        item.imagekitFileId = "";
        item.imageUrl = "";
        item.imageAlt = "";
      }

      item.updatedAt = new Date().toISOString();
      return item;
    });

    if (!updated) {
      if (savedReplacement) {
        await deleteStoredGalleryImage(
          savedReplacement.filename,
          savedReplacement.imagekitFileId
        );
      }
      return privateJson(
        {
          success: false,
          error: { code: "NOT_FOUND", message: "Product not found." },
        },
        404
      );
    }

    if (
      (previousFilename && previousFilename !== updated.imageFilename) ||
      (previousFileId && previousFileId !== updated.imagekitFileId)
    ) {
      await deleteUploadedImageIfUnused(previousFilename, previousFileId);
    }

    revalidateCatalogPaths(updated.slug);
    return privateJson({ success: true, data: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update product.";
    return privateJson(
      {
        success: false,
        error: { code: "UPDATE_ERROR", message },
      },
      400
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  await ensureCatalogSeeded();
  const { id } = await context.params;

  const removed = await mutateDatabase((db) => {
    const idx = db.products.findIndex((p) => p._id === id);
    if (idx === -1) return null;
    const [deleted] = db.products.splice(idx, 1);
    return deleted;
  });

  if (!removed) {
    return privateJson(
      {
        success: false,
        error: { code: "NOT_FOUND", message: "Product not found." },
      },
      404
    );
  }

  await deleteUploadedImageIfUnused(removed.imageFilename, removed.imagekitFileId);
  revalidateCatalogPaths(removed.slug);

  return privateJson({ success: true, data: { deleted: true, _id: id } });
}
