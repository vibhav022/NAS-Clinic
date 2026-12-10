import { z } from "zod";
import { privateJson, requireAdmin } from "@/lib/server/auth";
import { reorderGalleryItems } from "@/lib/server/store";

const reorderSchema = z.object({
  ids: z.array(z.string().min(1)).min(1),
});

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const body = await request.json().catch(() => null);
  const parsed = reorderSchema.safeParse(body);
  if (!parsed.success) {
    return privateJson(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Please provide an ordered list of image IDs.",
        },
      },
      400
    );
  }

  const items = await reorderGalleryItems(parsed.data.ids);

  return privateJson({ success: true, data: { items } });
}
