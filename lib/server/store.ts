import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getD1Database, type D1Database } from "./d1";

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
export type ServiceDestination = "skin-aesthetics" | "hair-care" | "wellness";
export type ServiceEntryType = "service" | "info";
export type ServicePriceType = "none" | "fixed" | "starts_from";
export type PublishStatus = "draft" | "published";
export type ProductCollection = "lip-care" | "hair-scalp-care" | "skincare";

export interface StoredServiceInfoItem {
  _id: string;
  entryType: ServiceEntryType;
  title: string;
  shortDescription: string;
  fullDetails: string;
  destination: ServiceDestination;
  imageUrl: string;
  imageFilename: string;
  imagekitFileId?: string;
  imageAlt: string;
  priceType: ServicePriceType;
  priceAmount: number | null;
  order: number;
  status: PublishStatus;
  slug?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StoredProductItem {
  _id: string;
  slug: string;
  name: string;
  category: string;
  collection: ProductCollection;
  badge: string;
  sizeLabel: string;
  description: string;
  fullDescription: string;
  usage: string;
  keyFocus: string[];
  priceAmount: number | null;
  imageUrl: string;
  imageFilename: string;
  imagekitFileId?: string;
  imageAlt: string;
  secondaryImageUrl?: string;
  secondaryImageAlt?: string;
  featuredOnHome: boolean;
  order: number;
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CatalogSeedState {
  servicesV1: boolean;
  productsV1: boolean;
}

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
  imagekitFileId?: string;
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
  servicesAndInfo: StoredServiceInfoItem[];
  products: StoredProductItem[];
  catalogSeeded: CatalogSeedState;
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
  servicesAndInfo: [],
  products: [],
  catalogSeeded: {
    servicesV1: false,
    productsV1: false,
  },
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

async function readFromD1(d1: D1Database): Promise<ClinicDatabase> {
  const [
    adminsRes,
    apptsRes,
    enqRes,
    galRes,
    svcRes,
    prodRes,
    settingsRow,
    seedRow,
  ] = await Promise.all([
    d1.prepare("SELECT * FROM admins").all<Record<string, unknown>>(),
    d1.prepare("SELECT * FROM appointments").all<Record<string, unknown>>(),
    d1.prepare("SELECT * FROM enquiries").all<Record<string, unknown>>(),
    d1.prepare("SELECT * FROM gallery ORDER BY sort_order ASC").all<Record<string, unknown>>(),
    d1.prepare("SELECT * FROM services_and_info ORDER BY sort_order ASC").all<Record<string, unknown>>(),
    d1.prepare("SELECT * FROM products ORDER BY sort_order ASC").all<Record<string, unknown>>(),
    d1.prepare("SELECT * FROM clinic_settings WHERE id = 1").first<Record<string, unknown>>(),
    d1.prepare("SELECT * FROM catalog_seed_state WHERE id = 1").first<Record<string, unknown>>(),
  ]);

  return {
    admins: adminsRes.results.map((r) => ({
      _id: String(r.id),
      name: String(r.name),
      email: String(r.email),
      passwordHash: String(r.password_hash),
      role: (r.role === "super_admin" ? "super_admin" : "clinic_admin"),
      isActive: Boolean(r.is_active),
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    })),
    appointments: apptsRes.results.map((r) => ({
      _id: String(r.id),
      bookingReference: String(r.booking_reference),
      service: String(r.service),
      mode: r.mode === "online" ? "online" : "in-clinic",
      patientName: String(r.patient_name),
      phone: String(r.phone),
      email: String(r.email ?? ""),
      preferredDate: String(r.preferred_date),
      preferredTime: String(r.preferred_time),
      reminderOptIn: Boolean(r.reminder_opt_in),
      notes: String(r.notes ?? ""),
      status: String(r.status) as AppointmentStatus,
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    })),
    enquiries: enqRes.results.map((r) => ({
      _id: String(r.id),
      name: String(r.name),
      phone: String(r.phone),
      email: String(r.email ?? ""),
      subject: String(r.subject ?? "general"),
      message: String(r.message),
      source: String(r.source ?? "website") as EnquirySource,
      status: String(r.status ?? "new") as EnquiryStatus,
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    })),
    gallery: galRes.results.map((r) => ({
      _id: String(r.id),
      title: String(r.title),
      altText: String(r.alt_text),
      label: String(r.label ?? "Clinic"),
      imageUrl: String(r.image_url),
      filename: String(r.filename ?? ""),
      imagekitFileId: String(r.imagekit_file_id ?? ""),
      order: Number(r.sort_order ?? 0),
      isPublished: Boolean(r.is_published),
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    })),
    servicesAndInfo: svcRes.results.map((r) => ({
      _id: String(r.id),
      slug: String(r.slug ?? ""),
      entryType: r.entry_type === "info" ? "info" : "service",
      title: String(r.title),
      shortDescription: String(r.short_description),
      fullDetails: String(r.full_details ?? ""),
      destination: String(r.destination) as ServiceDestination,
      imageUrl: String(r.image_url ?? ""),
      imageFilename: String(r.image_filename ?? ""),
      imagekitFileId: String(r.imagekit_file_id ?? ""),
      imageAlt: String(r.image_alt ?? ""),
      priceType: String(r.price_type ?? "none") as ServicePriceType,
      priceAmount: r.price_amount === null || r.price_amount === undefined ? null : Number(r.price_amount),
      order: Number(r.sort_order ?? 0),
      status: r.status === "draft" ? "draft" : "published",
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    })),
    products: prodRes.results.map((r) => ({
      _id: String(r.id),
      slug: String(r.slug),
      name: String(r.name),
      category: String(r.category),
      collection: String(r.collection) as ProductCollection,
      badge: String(r.badge ?? ""),
      sizeLabel: String(r.size_label ?? ""),
      description: String(r.description),
      fullDescription: String(r.full_description ?? ""),
      usage: String(r.usage_text ?? ""),
      keyFocus: JSON.parse(String(r.key_focus_json || "[]")) as string[],
      priceAmount: r.price_amount === null || r.price_amount === undefined ? null : Number(r.price_amount),
      imageUrl: String(r.image_url ?? ""),
      imageFilename: String(r.image_filename ?? ""),
      imagekitFileId: String(r.imagekit_file_id ?? ""),
      imageAlt: String(r.image_alt ?? ""),
      secondaryImageUrl: r.secondary_image_url ? String(r.secondary_image_url) : undefined,
      secondaryImageAlt: r.secondary_image_alt ? String(r.secondary_image_alt) : undefined,
      featuredOnHome: Boolean(r.featured_on_home),
      order: Number(r.sort_order ?? 0),
      status: r.status === "draft" ? "draft" : "published",
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    })),
    catalogSeeded: {
      servicesV1: Boolean(seedRow?.services_v1),
      productsV1: Boolean(seedRow?.products_v1),
    },
    clinicSettings: settingsRow
      ? {
          mode: String(settingsRow.mode ?? "follow_hours") as ClinicStatusMode,
          hoursConfirmed: Boolean(settingsRow.hours_confirmed),
          closureMessage: String(settingsRow.closure_message ?? ""),
          overrideExpiresAt: settingsRow.override_expires_at
            ? String(settingsRow.override_expires_at)
            : null,
          updatedAt: String(settingsRow.updated_at),
        }
      : structuredClone(DEFAULT_DB.clinicSettings),
  };
}

async function writeToD1(d1: D1Database, db: ClinicDatabase): Promise<void> {
  const stmts = [
    d1.prepare("DELETE FROM admins"),
    d1.prepare("DELETE FROM appointments"),
    d1.prepare("DELETE FROM enquiries"),
    d1.prepare("DELETE FROM gallery"),
    d1.prepare("DELETE FROM services_and_info"),
    d1.prepare("DELETE FROM products"),
    d1.prepare("DELETE FROM clinic_settings"),
    d1.prepare("DELETE FROM catalog_seed_state"),
  ];

  for (const a of db.admins) {
    stmts.push(
      d1
        .prepare(
          "INSERT INTO admins (id, name, email, password_hash, role, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(a._id, a.name, a.email, a.passwordHash, a.role, a.isActive ? 1 : 0, a.createdAt, a.updatedAt)
    );
  }
  for (const a of db.appointments) {
    stmts.push(
      d1
        .prepare(
          "INSERT INTO appointments (id, booking_reference, service, mode, patient_name, phone, email, preferred_date, preferred_time, reminder_opt_in, notes, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(a._id, a.bookingReference, a.service, a.mode, a.patientName, a.phone, a.email, a.preferredDate, a.preferredTime, a.reminderOptIn ? 1 : 0, a.notes, a.status, a.createdAt, a.updatedAt)
    );
  }
  for (const e of db.enquiries) {
    stmts.push(
      d1
        .prepare(
          "INSERT INTO enquiries (id, name, phone, email, subject, message, source, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(e._id, e.name, e.phone, e.email, e.subject, e.message, e.source, e.status, e.createdAt, e.updatedAt)
    );
  }
  for (const g of db.gallery) {
    stmts.push(
      d1
        .prepare(
          "INSERT INTO gallery (id, title, alt_text, label, image_url, filename, imagekit_file_id, sort_order, is_published, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(g._id, g.title, g.altText, g.label, g.imageUrl, g.filename, g.imagekitFileId ?? "", g.order, g.isPublished ? 1 : 0, g.createdAt, g.updatedAt)
    );
  }
  for (const s of db.servicesAndInfo) {
    stmts.push(
      d1
        .prepare(
          "INSERT INTO services_and_info (id, slug, entry_type, title, short_description, full_details, destination, image_url, image_filename, imagekit_file_id, image_alt, price_type, price_amount, sort_order, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(s._id, s.slug ?? "", s.entryType, s.title, s.shortDescription, s.fullDetails, s.destination, s.imageUrl, s.imageFilename, s.imagekitFileId ?? "", s.imageAlt, s.priceType, s.priceAmount, s.order, s.status, s.createdAt, s.updatedAt)
    );
  }
  for (const p of db.products) {
    stmts.push(
      d1
        .prepare(
          "INSERT INTO products (id, slug, name, category, collection, badge, size_label, description, full_description, usage_text, key_focus_json, price_amount, image_url, image_filename, imagekit_file_id, image_alt, secondary_image_url, secondary_image_alt, featured_on_home, sort_order, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(p._id, p.slug, p.name, p.category, p.collection, p.badge, p.sizeLabel, p.description, p.fullDescription, p.usage, JSON.stringify(p.keyFocus), p.priceAmount, p.imageUrl, p.imageFilename, p.imagekitFileId ?? "", p.imageAlt, p.secondaryImageUrl ?? "", p.secondaryImageAlt ?? "", p.featuredOnHome ? 1 : 0, p.order, p.status, p.createdAt, p.updatedAt)
    );
  }
  stmts.push(
    d1
      .prepare(
        "INSERT INTO clinic_settings (id, mode, hours_confirmed, closure_message, override_expires_at, updated_at) VALUES (1, ?, ?, ?, ?, ?)"
      )
      .bind(db.clinicSettings.mode, db.clinicSettings.hoursConfirmed ? 1 : 0, db.clinicSettings.closureMessage, db.clinicSettings.overrideExpiresAt, db.clinicSettings.updatedAt)
  );
  stmts.push(
    d1
      .prepare(
        "INSERT INTO catalog_seed_state (id, services_v1, products_v1) VALUES (1, ?, ?)"
      )
      .bind(db.catalogSeeded.servicesV1 ? 1 : 0, db.catalogSeeded.productsV1 ? 1 : 0)
  );

  await d1.batch(stmts);
}

export async function readDatabase(): Promise<ClinicDatabase> {
  const d1 = await getD1Database();
  if (d1) {
    return readFromD1(d1);
  }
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
      servicesAndInfo: Array.isArray(parsed.servicesAndInfo)
        ? parsed.servicesAndInfo
        : [],
      products: Array.isArray(parsed.products) ? parsed.products : [],
      catalogSeeded: {
        ...DEFAULT_DB.catalogSeeded,
        ...(parsed.catalogSeeded ?? {}),
      },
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
    const d1 = await getD1Database();
    if (d1) {
      const db = await readFromD1(d1);
      result = await mutator(db);
      await writeToD1(d1, db);
      return;
    }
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
