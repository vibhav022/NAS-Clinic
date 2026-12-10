import { z } from "zod";
import { privateJson, requireAdmin } from "@/lib/server/auth";
import { APPOINTMENT_STATUSES, updateAppointmentStatus } from "@/lib/server/store";

const patchSchema = z.object({
  status: z.enum(APPOINTMENT_STATUSES),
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
          message: "Invalid appointment status.",
        },
      },
      400
    );
  }

  const updated = await updateAppointmentStatus(id, parsed.data.status);

  if (!updated) {
    return privateJson(
      {
        success: false,
        error: { code: "NOT_FOUND", message: "Appointment not found." },
      },
      404
    );
  }

  return privateJson({ success: true, data: updated });
}
