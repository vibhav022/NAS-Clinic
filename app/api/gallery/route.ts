import { publicNoStoreJson } from "@/lib/server/auth";
import { readDatabase } from "@/lib/server/store";

export async function GET() {
  const db = await readDatabase();
  const items = db.gallery
    .filter((item) => item.isPublished)
    .sort((a, b) => a.order - b.order)
    .map(({ _id, title, altText, label, imageUrl, order }) => ({
      _id,
      title,
      altText,
      label,
      imageUrl,
      order,
    }));

  return publicNoStoreJson({ success: true, data: { items } });
}
