import { privateJson, requireAdmin } from "@/lib/server/auth";
import {
  deleteUploadedImageIfUnused,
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
    let entryType: ServiceEntryType | undefined;
    let title: string | undefined;
    let shortDescription: string | undefined;
    let fullDetails: string | undefined;
    let destination: ServiceDestination | undefined;
    let imageAlt: string | undefined;
    let clearImage = false;
    let priceType: ServicePriceType | undefined;
    let priceAmount: number | null | undefined;
    let order: number | undefined;
    let status: PublishStatus | undefined;
    let replacementFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      if (formData.has("entryType")) {
        entryType =
          String(formData.get("entryType")) === "info" ? "info" : "service";
      }
      if (formData.has("title")) title = String(formData.get("title") ?? "").trim();
      if (formData.has("shortDescription")) {
        shortDescription = String(formData.get("shortDescription") ?? "").trim();
      }
      if (formData.has("fullDetails")) {
        fullDetails = String(formData.get("fullDetails") ?? "").trim();
      }
      if (formData.has("destination")) {
        const dest = String(formData.get("destination") ?? "").trim();
        if (!VALID_DESTINATIONS.has(dest)) {
          return privateJson(
            {
              success: false,
              error: {
                code: "VALIDATION_ERROR",
                message: "Please choose a valid destination.",
              },
            },
            400
          );
        }
        destination = dest as ServiceDestination;
      }
      if (formData.has("imageAlt")) {
        imageAlt = String(formData.get("imageAlt") ?? "").trim();
      }
      if (String(formData.get("clearImage") ?? "") === "true") {
        clearImage = true;
      }
      if (formData.has("priceType")) {
        const pt = String(formData.get("priceType"));
        priceType =
          pt === "fixed" || pt === "starts_from" ? pt : "none";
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
                  message: "Please enter a valid non-negative price amount.",
                },
              },
              400
            );
          }
          priceAmount = Math.round(parsed);
        }
      }
      if (formData.has("order")) {
        const parsedOrder = Number(formData.get("order"));
        if (Number.isFinite(parsedOrder)) order = Math.round(parsedOrder);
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
      if (typeof body.order === "number" && Number.isFinite(body.order)) {
        order = Math.round(body.order);
      }
    }

    if (title !== undefined && (!title || title.length > 140)) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Title must be between 1 and 140 characters.",
          },
        },
        400
      );
    }

    if (
      shortDescription !== undefined &&
      (!shortDescription || shortDescription.length > 1200)
    ) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Description must be between 1 and 1200 characters.",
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
        folder: "/nas-clinic/services",
        isPrivate: status === "draft",
      });
    }

    let previousFilename = "";
    let previousFileId = "";
    const updated = await mutateDatabase((db) => {
      const item = db.servicesAndInfo.find((s) => s._id === id);
      if (!item) return null;

      if (entryType !== undefined) item.entryType = entryType;
      if (title !== undefined) {
        item.title = title;
        if (!item.slug?.startsWith("seed-")) {
          item.slug = slugifyText(title);
        }
      }
      if (shortDescription !== undefined) item.shortDescription = shortDescription;
      if (fullDetails !== undefined) item.fullDetails = fullDetails.slice(0, 3000);
      if (destination !== undefined) item.destination = destination;
      if (imageAlt !== undefined) item.imageAlt = imageAlt.slice(0, 200);
      if (order !== undefined) item.order = order;
      if (status !== undefined) item.status = status;

      if (item.entryType === "info") {
        item.priceType = "none";
        item.priceAmount = null;
      } else {
        if (priceType !== undefined) item.priceType = priceType;
        if (priceAmount !== undefined) item.priceAmount = priceAmount;
        if (item.priceType === "none") item.priceAmount = null;
      }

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
          error: { code: "NOT_FOUND", message: "Service or info item not found." },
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

    revalidateCatalogPaths();
    return privateJson({ success: true, data: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update entry.";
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
    const idx = db.servicesAndInfo.findIndex((s) => s._id === id);
    if (idx === -1) return null;
    const [deleted] = db.servicesAndInfo.splice(idx, 1);
    return deleted;
  });

  if (!removed) {
    return privateJson(
      {
        success: false,
        error: { code: "NOT_FOUND", message: "Service or info item not found." },
      },
      404
    );
  }

  await deleteUploadedImageIfUnused(removed.imageFilename, removed.imagekitFileId);
  revalidateCatalogPaths();

  return privateJson({ success: true, data: { deleted: true, _id: id } });
}
