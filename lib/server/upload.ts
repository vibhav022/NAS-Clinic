import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getGalleryUploadDir } from "./store";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

function detectImageTypeFromMagicBytes(buf: Buffer): string | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "image/png";
  }
  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}

export async function saveValidatedGalleryImage(file: File): Promise<{
  filename: string;
  imageUrl: string;
}> {
  if (!file || file.size === 0) {
    throw new Error("Please select an image file to upload.");
  }

  if (file.size > MAX_FILE_BYTES) {
    throw new Error("Image file size must be 5 MB or less.");
  }

  const declaredExt = ALLOWED_MIME_TO_EXT[file.type];
  if (!declaredExt) {
    throw new Error("Only JPEG, PNG, and WebP images are allowed.");
  }

  const arrayBuf = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuf);
  const detectedMime = detectImageTypeFromMagicBytes(buffer);
  if (!detectedMime || !ALLOWED_MIME_TO_EXT[detectedMime]) {
    throw new Error(
      "Invalid image file content. Only valid JPEG, PNG, and WebP files are accepted."
    );
  }

  const ext = ALLOWED_MIME_TO_EXT[detectedMime];
  const filename = `${crypto.randomUUID()}${ext}`;
  const uploadDir = getGalleryUploadDir();
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(/*turbopackIgnore: true*/ uploadDir, filename), buffer);

  return {
    filename,
    imageUrl: `/api/gallery/uploads/${filename}`,
  };
}

export async function deleteStoredGalleryImage(filename: string): Promise<void> {
  if (!filename || filename.includes("..") || filename.includes("/") || filename.includes("\\")) {
    return;
  }
  try {
    await fs.unlink(path.join(getGalleryUploadDir(), filename));
  } catch {
    // Ignore if file already missing
  }
}
