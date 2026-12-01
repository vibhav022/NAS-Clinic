import { z } from "zod";
import { privateJson, requireAdmin } from "@/lib/server/auth";
import { ENQUIRY_STATUSES, mutateDatabase } from "@/lib/server/store";

const patchSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return privateJson(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid enquiry status.",
        },
      },
      400
    );
  }

  const updated = await mutateDatabase((db) => {
    const item = db.enquiries.find((e) => e._id === id);
    if (!item) return null;
    item.status = parsed.data.status;
    item.updatedAt = new Date().toISOString();
    return {
      ...item,
      source: item.source ?? "website",
    };
  });

  if (!updated) {
    return privateJson(
      {
        success: false,
        error: { code: "NOT_FOUND", message: "Enquiry not found." },
      },
      404
    );
  }

  return privateJson({ success: true, data: updated });
}
