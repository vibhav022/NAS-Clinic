import { z } from "zod";
import { privateJson, requireAdmin } from "@/lib/server/auth";
import { computeClinicStatus } from "@/lib/server/clinicStatus";
import { readDatabase, upsertClinicSettings } from "@/lib/server/store";

const patchSchema = z.object({
  mode: z.enum(["follow_hours", "force_open", "force_closed"]),
  hoursConfirmed: z.boolean().optional(),
  closureMessage: z.string().trim().max(240).optional().default(""),
  overrideExpiresAt: z
    .string()
    .trim()
    .nullable()
    .optional()
    .transform((val) => {
      if (!val) return null;
      const ms = Date.parse(val);
      return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
    }),
});

export async function GET() {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const db = await readDatabase();
  return privateJson({
    success: true,
    data: computeClinicStatus(db.clinicSettings),
  });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return privateJson(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message:
            parsed.error.issues[0]?.message ?? "Invalid clinic status settings.",
        },
      },
      400
    );
  }

  const current = await readDatabase();
  const nextSettings = {
    mode: parsed.data.mode,
    hoursConfirmed:
      parsed.data.hoursConfirmed ?? current.clinicSettings.hoursConfirmed,
    closureMessage: parsed.data.closureMessage,
    overrideExpiresAt:
      parsed.data.mode === "follow_hours"
        ? null
        : parsed.data.overrideExpiresAt ?? null,
    updatedAt: new Date().toISOString(),
  };
  await upsertClinicSettings(nextSettings);
  const updated = computeClinicStatus(nextSettings);

  return privateJson({ success: true, data: updated });
}
