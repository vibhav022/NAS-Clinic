import crypto from "node:crypto";
import { privateJson, requireAdmin } from "@/lib/server/auth";
import { mutateDatabase, readDatabase } from "@/lib/server/store";
import { saveValidatedGalleryImage } from "@/lib/server/upload";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const db = await readDatabase();
  const items = [...db.gallery].sort((a, b) => a.order - b.order);
  return privateJson({ success: true, data: { items } });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const title = String(formData.get("title") ?? "").trim();
    const altText = String(formData.get("altText") ?? "").trim();
    const label = String(formData.get("label") ?? "").trim() || "Clinic";
    const isPublished = String(formData.get("isPublished") ?? "true") !== "false";

    if (!title || title.length > 120) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Image title is required (max 120 characters).",
          },
        },
        400
      );
    }

    if (!altText || altText.length > 200) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Alt text is required (max 200 characters).",
          },
        },
        400
      );
    }

    if (!(file instanceof File)) {
      return privateJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Please select a JPEG, PNG, or WebP image file.",
          },
        },
        400
      );
    }

    const saved = await saveValidatedGalleryImage(file, {
      folder: "/nas-clinic/gallery",
      isPrivate: !isPublished,
    });
    const now = new Date().toISOString();

    const item = await mutateDatabase((db) => {
      const maxOrder = db.gallery.reduce(
        (max, g) => (g.order > max ? g.order : max),
        -1
      );
      const created = {
        _id: crypto.randomUUID(),
        title,
        altText,
        label: label.slice(0, 40),
        imageUrl: saved.imageUrl,
        filename: saved.filename,
        imagekitFileId: saved.imagekitFileId,
        order: maxOrder + 1,
        isPublished,
        createdAt: now,
        updatedAt: now,
      };
      db.gallery.push(created);
      return created;
    });

    return privateJson({ success: true, data: item }, 201);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to upload gallery image.";
    return privateJson(
      {
        success: false,
        error: {
          code: "UPLOAD_ERROR",
          message,
        },
      },
      400
    );
  }
}
