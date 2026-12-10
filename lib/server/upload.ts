import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getWorkerEnvVar } from "./d1";
import { getGalleryUploadDir } from "./store";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

function detectImageTypeFromMagicBytes(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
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
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

export async function saveValidatedGalleryImage(
  file: File,
  options?: { folder?: string; isPrivate?: boolean }
): Promise<{
  filename: string;
  imageUrl: string;
  imagekitFileId: string;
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
  const imagekitPrivateKey = await getWorkerEnvVar("IMAGEKIT_PRIVATE_KEY");

  if (imagekitPrivateKey) {
    const form = new FormData();
    form.append(
      "file",
      new Blob([buffer], { type: detectedMime }),
      filename
    );
    form.append("fileName", filename);
    form.append("folder", options?.folder || "/nas-clinic");
    form.append("useUniqueFileName", "true");
    if (options?.isPrivate) {
      form.append("isPrivateFile", "true");
    }

    const authHeader = `Basic ${Buffer.from(`${imagekitPrivateKey}:`).toString("base64")}`;
    const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: { Authorization: authHeader },
      body: form,
    });

    const data = (await res.json().catch(() => null)) as {
      url?: string;
      fileId?: string;
      name?: string;
      message?: string;
    } | null;

    if (!res.ok || !data?.url || !data?.fileId) {
      throw new Error(
        data?.message || "ImageKit upload failed. Please check IMAGEKIT_PRIVATE_KEY."
      );
    }

    return {
      filename: data.name || filename,
      imageUrl: data.url,
      imagekitFileId: data.fileId,
    };
  }

  // Local fallback when IMAGEKIT_PRIVATE_KEY is not configured in dev
  const uploadDir = getGalleryUploadDir();
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(
    path.join(/*turbopackIgnore: true*/ uploadDir, filename),
    buffer
  );

  return {
    filename,
    imageUrl: `/api/gallery/uploads/${filename}`,
    imagekitFileId: "",
  };
}

export async function deleteStoredGalleryImage(
  filename: string,
  imagekitFileId?: string
): Promise<void> {
  if (imagekitFileId) {
    const imagekitPrivateKey = await getWorkerEnvVar("IMAGEKIT_PRIVATE_KEY");
    if (imagekitPrivateKey) {
      const authHeader = `Basic ${Buffer.from(`${imagekitPrivateKey}:`).toString("base64")}`;
      await fetch(
        `https://api.imagekit.io/v1/files/${encodeURIComponent(imagekitFileId)}`,
        {
          method: "DELETE",
          headers: { Authorization: authHeader },
        }
      ).catch(() => undefined);
    }
    return;
  }

  if (
    !filename ||
    filename.includes("..") ||
    filename.includes("/") ||
    filename.includes("\\")
  ) {
    return;
  }
  try {
    await fs.unlink(path.join(getGalleryUploadDir(), filename));
  } catch {
    // Ignore if file already missing
  }
}
