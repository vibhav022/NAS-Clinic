import crypto from "node:crypto";
import { z } from "zod";
import { publicNoStoreJson } from "@/lib/server/auth";
import {
  generateBookingReference,
  getTodayIST,
  mutateDatabase,
  normalisePhoneDigits,
} from "@/lib/server/store";

const APPOINTMENT_SERVICES = [
  "homoeopathy",
  "skin-aesthetics",
  "hair-care",
  "wellness",
  "online",
] as const;

const CONSULTATION_MODES = ["in-clinic", "online"] as const;

const createAppointmentSchema = z.object({
  service: z.enum(APPOINTMENT_SERVICES),
  mode: z.enum(CONSULTATION_MODES),
  patientName: z
    .string()
    .trim()
    .min(1, "Patient full name is required.")
    .max(120, "Patient name must be 120 characters or fewer."),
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
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Preferred date must be in YYYY-MM-DD format.")
    .refine((val) => val >= getTodayIST(), {
      message: "Preferred date cannot be in the past.",
    }),
  preferredTime: z
    .string()
    .trim()
    .max(30, "Preferred time must be 30 characters or fewer.")
    .optional()
    .default(""),
  reminderOptIn: z.boolean().optional().default(true),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be 1000 characters or fewer.")
    .optional()
    .default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = createAppointmentSchema.safeParse(body);
    if (!parsed.success) {
      return publicNoStoreJson(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message:
              parsed.error.issues[0]?.message ??
              "Please check your appointment details.",
          },
        },
        400
      );
    }

    const now = new Date().toISOString();
    const record = await mutateDatabase((db) => {
      let bookingReference = generateBookingReference();
      while (
        db.appointments.some((a) => a.bookingReference === bookingReference)
      ) {
        bookingReference = generateBookingReference();
      }

      const item = {
        _id: crypto.randomUUID(),
        bookingReference,
        service: parsed.data.service,
        mode: parsed.data.mode,
        patientName: parsed.data.patientName,
        phone: parsed.data.phone,
        email: parsed.data.email,
        preferredDate: parsed.data.preferredDate,
        preferredTime: parsed.data.preferredTime,
        reminderOptIn: parsed.data.reminderOptIn,
        notes: parsed.data.notes,
        status: "pending" as const,
        createdAt: now,
        updatedAt: now,
      };

      db.appointments.unshift(item);
      return item;
    });

    return publicNoStoreJson(
      {
        success: true,
        data: {
          bookingReference: record.bookingReference,
          status: record.status,
          service: record.service,
          mode: record.mode,
          preferredDate: record.preferredDate,
          preferredTime: record.preferredTime,
          reminderOptIn: record.reminderOptIn,
          createdAt: record.createdAt,
        },
      },
      201
    );
  } catch (error) {
    console.error("[api/appointments] error:", error);
    return publicNoStoreJson(
      {
        success: false,
        error: {
          code: "INTERNAL_ERROR",
          message: "Unable to save appointment request right now.",
        },
      },
      500
    );
  }
}
