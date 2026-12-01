import { privateJson, requireAdmin } from "@/lib/server/auth";
import { mutateDatabase } from "@/lib/server/store";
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

  const { id } = await context.params;
  const contentType = request.headers.get("content-type") ?? "";

  try {
    let title: string | undefined;
    let altText: string | undefined;
    let label: string | undefined;
    let isPublished: boolean | undefined;
    let order: number | undefined;
    let replacementFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      if (formData.has("title")) title = String(formData.get("title") ?? "").trim();
      if (formData.has("altText")) altText = String(formData.get("altText") ?? "").trim();
      if (formData.has("label")) label = String(formData.get("label") ?? "").trim();
      if (formData.has("isPublished")) {
        isPublished = String(formData.get("isPublished")) === "true";
      }
      if (formData.has("order")) {
        const parsedOrder = Number(formData.get("order"));
        if (Number.isFinite(parsedOrder)) order = parsedOrder;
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
      if (typeof body.title === "string") title = body.title.trim();
      if (typeof body.altText === "string") altText = body.altText.trim();
      if (typeof body.label === "string") label = body.label.trim();
      if (typeof body.isPublished === "boolean") isPublished = body.isPublished;
      if (typeof body.order === "number" && Number.isFinite(body.order)) {
        order = body.order;
      }
    }

    if (title !== undefined && (!title || title.length > 120)) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Title must be between 1 and 120 characters.",
          },
        },
        400
      );
    }

    if (altText !== undefined && (!altText || altText.length > 200)) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Alt text must be between 1 and 200 characters.",
          },
        },
        400
      );
    }

    let savedReplacement: { filename: string; imageUrl: string } | null = null;
    if (replacementFile) {
      savedReplacement = await saveValidatedGalleryImage(replacementFile);
    }

    let previousFilename: string | null = null;
    const updated = await mutateDatabase((db) => {
      const item = db.gallery.find((g) => g._id === id);
      if (!item) return null;

      if (title !== undefined) item.title = title;
      if (altText !== undefined) item.altText = altText;
      if (label !== undefined) item.label = label.slice(0, 40) || "Clinic";
      if (isPublished !== undefined) item.isPublished = isPublished;
      if (order !== undefined) item.order = order;

      if (savedReplacement) {
        previousFilename = item.filename;
        item.filename = savedReplacement.filename;
        item.imageUrl = savedReplacement.imageUrl;
      }

      item.updatedAt = new Date().toISOString();
      return item;
    });

    if (!updated) {
      if (savedReplacement) {
        await deleteStoredGalleryImage(savedReplacement.filename);
      }
      return privateJson(
        {
          success: false,
          error: { code: "NOT_FOUND", message: "Gallery item not found." },
        },
        404
      );
    }

    if (previousFilename) {
      await deleteStoredGalleryImage(previousFilename);
    }

    return privateJson({ success: true, data: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update gallery item.";
    return privateJson(
      {
        success: false,
        error: { code: "UPLOAD_ERROR", message },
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

  const { id } = await context.params;
  const deleted = await mutateDatabase((db) => {
    const idx = db.gallery.findIndex((g) => g._id === id);
    if (idx === -1) return null;
    const [removed] = db.gallery.splice(idx, 1);
    db.gallery
      .sort((a, b) => a.order - b.order)
      .forEach((item, i) => {
        item.order = i;
      });
    return removed;
  });

  if (!deleted) {
    return privateJson(
      {
        success: false,
        error: { code: "NOT_FOUND", message: "Gallery item not found." },
      },
      404
    );
  }

  await deleteStoredGalleryImage(deleted.filename);
  return privateJson({ success: true, data: { deletedId: id } });
}
