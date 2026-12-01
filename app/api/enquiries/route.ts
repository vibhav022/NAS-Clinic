import crypto from "node:crypto";
import { z } from "zod";
import { publicNoStoreJson } from "@/lib/server/auth";
import { mutateDatabase, normalisePhoneDigits } from "@/lib/server/store";

const ENQUIRY_SUBJECTS = [
  "general",
  "homoeopathy",
  "aesthetics",
  "hair",
  "wellness",
  "al-beauty",
] as const;

const createEnquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Full name is required.")
    .max(120, "Full name must be 120 characters or fewer."),
  phone: z
    .string()
    .transform((val) => normalisePhoneDigits(val))
    .refine((val) => val.length === 10, {
      message: "Please provide a valid 10-digit phone number.",
    }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please provide a valid email address."),
  subject: z.enum(ENQUIRY_SUBJECTS),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = createEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return publicNoStoreJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message:
              parsed.error.issues[0]?.message ??
              "Please check your enquiry details.",
          },
        },
        400
      );
    }

    const now = new Date().toISOString();
    const record = await mutateDatabase((db) => {
      const item = {
        _id: crypto.randomUUID(),
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
        source: "website" as const,
        status: "new" as const,
        createdAt: now,
        updatedAt: now,
      };
      db.enquiries.unshift(item);
      return item;
    });

    return publicNoStoreJson(
      {
        success: true,
        data: {
          id: record._id,
          createdAt: record.createdAt,
        },
      },
      201
    );
  } catch (error) {
    console.error("[api/enquiries] error:", error);
    return publicNoStoreJson(
      {
        success: false,
        error: {
          code: "INTERNAL_ERROR",
          message: "Unable to send your enquiry right now.",
        },
      },
      500
    );
  }
}
