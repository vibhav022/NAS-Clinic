import crypto from "node:crypto";
import { z } from "zod";
import { privateJson, requireAdmin } from "@/lib/server/auth";
import {
  ENQUIRY_SOURCES,
  ENQUIRY_STATUSES,
  mutateDatabase,
  normalisePhoneDigits,
  readDatabase,
} from "@/lib/server/store";

const MANUAL_ENQUIRY_SUBJECTS = [
  "general",
  "homoeopathy",
  "aesthetics",
  "hair",
  "wellness",
  "al-beauty",
] as const;

const createManualEnquirySchema = z.object({
  name: z.string().trim().min(1, "Patient name is required.").max(120),
  phone: z
    .string()
    .transform((val) => normalisePhoneDigits(val))
    .refine((val) => val.length >= 10 && val.length <= 15, {
      message: "Please provide a valid phone number.",
    }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .optional()
    .default("")
    .refine((val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "Please provide a valid email address.",
    }),
  subject: z.enum(MANUAL_ENQUIRY_SUBJECTS),
  message: z.string().trim().min(3, "Notes / message is required.").max(2000),
  source: z.enum(ENQUIRY_SOURCES).default("phone"),
  status: z.enum(ENQUIRY_STATUSES).optional().default("contacted"),
});

export async function GET(request: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status")?.trim() ?? "all";
  const source = searchParams.get("source")?.trim() ?? "all";
  const search = searchParams.get("search")?.trim().toLowerCase() ?? "";
  const pageRaw = Number(searchParams.get("page") ?? "1");
  const limitRaw = Number(searchParams.get("limit") ?? "10");

  const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.floor(pageRaw) : 1;
  const limit =
    Number.isFinite(limitRaw) && limitRaw >= 1 && limitRaw <= 100
      ? Math.floor(limitRaw)
      : 10;

  const db = await readDatabase();
  let filtered = [...db.enquiries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  if (
    status !== "all" &&
    (ENQUIRY_STATUSES as readonly string[]).includes(status)
  ) {
    filtered = filtered.filter((e) => e.status === status);
  }

  if (
    source !== "all" &&
    (ENQUIRY_SOURCES as readonly string[]).includes(source)
  ) {
    filtered = filtered.filter((e) => (e.source ?? "website") === source);
  }

  if (search) {
    filtered = filtered.filter(
      (e) =>
        e.name.toLowerCase().includes(search) ||
        e.phone.toLowerCase().includes(search) ||
        e.email.toLowerCase().includes(search) ||
        e.subject.toLowerCase().includes(search) ||
        e.message.toLowerCase().includes(search)
    );
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const items = filtered.slice(start, start + limit).map((e) => ({
    ...e,
    source: e.source ?? "website",
  }));

  return privateJson({
    success: true,
    data: {
      items,
      pagination: {
        page: safePage,
        limit,
        total,
        totalPages,
      },
    },
  });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.errorResponse) return auth.errorResponse;

  const body = await request.json().catch(() => null);
  const parsed = createManualEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return privateJson(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message:
            parsed.error.issues[0]?.message ?? "Invalid enquiry details.",
        },
      },
      400
    );
  }

  const now = new Date().toISOString();
  const created = await mutateDatabase((db) => {
    const item = {
      _id: crypto.randomUUID(),
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
      source: parsed.data.source,
      status: parsed.data.status,
      createdAt: now,
      updatedAt: now,
    };
    db.enquiries.unshift(item);
    return item;
  });

  return privateJson({ success: true, data: created }, 201);
}
