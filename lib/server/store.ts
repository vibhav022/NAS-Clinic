import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

export const APPOINTMENT_STATUSES = [
  "pending",
  "confirmed",
  "rescheduled",
  "cancelled",
  "completed",
  "no-show",
] as const;

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "reviewed",
  "resolved",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const ENQUIRY_SOURCES = [
  "website",
  "phone",
  "whatsapp",
  "walk-in",
] as const;

export type EnquirySource = (typeof ENQUIRY_SOURCES)[number];

export type ClinicStatusMode = "follow_hours" | "force_open" | "force_closed";

export interface StoredAdmin {
  _id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "clinic_admin" | "super_admin";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StoredAppointment {
  _id: string;
  bookingReference: string;
  service: string;
  mode: "in-clinic" | "online";
  patientName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  reminderOptIn: boolean;
  notes: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface StoredEnquiry {
  _id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  source: EnquirySource;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface StoredGalleryItem {
  _id: string;
  title: string;
  altText: string;
  label: string;
  imageUrl: string;
  filename: string;
  order: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StoredClinicSettings {
  mode: ClinicStatusMode;
  hoursConfirmed: boolean;
  closureMessage: string;
  overrideExpiresAt: string | null;
  updatedAt: string;
}

export interface ClinicDatabase {
  admins: StoredAdmin[];
  appointments: StoredAppointment[];
  enquiries: StoredEnquiry[];
  gallery: StoredGalleryItem[];
  clinicSettings: StoredClinicSettings;
}

export function getDataDir(): string {
  return (
    process.env.CLINIC_DATA_DIR ||
    path.join(process.cwd(), ".data")
  );
}

export function getGalleryUploadDir(): string {
  return path.join(getDataDir(), "gallery-uploads");
}

function getDbFilePath(): string {
  return path.join(getDataDir(), "clinic-db.json");
}

const DEFAULT_DB: ClinicDatabase = {
  admins: [],
  appointments: [],
  enquiries: [],
  gallery: [],
  clinicSettings: {
    mode: "follow_hours",
    hoursConfirmed: false,
    closureMessage: "",
    overrideExpiresAt: null,
    updatedAt: new Date(0).toISOString(),
  },
};

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDirs(): Promise<void> {
  await fs.mkdir(getDataDir(), { recursive: true });
  await fs.mkdir(getGalleryUploadDir(), { recursive: true });
}

export async function readDatabase(): Promise<ClinicDatabase> {
  await ensureDirs();
  const dbPath = getDbFilePath();
  try {
    const raw = await fs.readFile(dbPath, "utf8");
    const parsed = JSON.parse(raw) as Partial<ClinicDatabase>;
    return {
      admins: Array.isArray(parsed.admins) ? parsed.admins : [],
      appointments: Array.isArray(parsed.appointments)
        ? parsed.appointments
        : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
      clinicSettings: {
        ...DEFAULT_DB.clinicSettings,
        ...(parsed.clinicSettings ?? {}),
      },
    };
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return structuredClone(DEFAULT_DB);
    }
    throw err;
  }
}

export async function mutateDatabase<T>(
  mutator: (db: ClinicDatabase) => T | Promise<T>
): Promise<T> {
  let result!: T;
  const task = writeQueue.then(async () => {
    const db = await readDatabase();
    result = await mutator(db);
    await ensureDirs();
    const dbPath = getDbFilePath();
    const tmpPath = `${dbPath}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmpPath, dbPath);
  });
  writeQueue = task.catch(() => undefined);
  await task;
  return result;
}

export function getTodayIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

export function generateBookingReference(): string {
  const datePart = getTodayIST().replace(/-/g, "");
  const randomPart = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `NAS-${datePart}-${randomPart}`;
}

export function normalisePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}
