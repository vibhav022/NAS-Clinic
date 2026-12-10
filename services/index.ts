export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api";

export class ApiError extends Error {
  public readonly status: number;
  public readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

interface ApiFailureResponse {
  success?: false;
  error?: {
    code?: string;
    message?: string;
  };
}

async function requestJson<TResponse>(
  path: string,
  options: RequestInit = {}
): Promise<TResponse> {
  const isFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError(
      "Unable to reach the clinic server right now. Please try again or contact us via WhatsApp.",
      0,
      "NETWORK_ERROR"
    );
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const errBody = body as ApiFailureResponse | null;
    throw new ApiError(
      errBody?.error?.message ?? "Something went wrong. Please try again.",
      response.status,
      errBody?.error?.code
    );
  }

  return body as TResponse;
}

export interface SubmitEnquiryPayload {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface SubmitEnquiryResponse {
  success: true;
  data: {
    id: string;
    createdAt: string;
  };
}

export function submitEnquiry(payload: SubmitEnquiryPayload) {
  return requestJson<SubmitEnquiryResponse>("/enquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface CreateAppointmentPayload {
  service: string;
  mode: "in-clinic" | "online";
  patientName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime?: string;
  reminderOptIn?: boolean;
  notes?: string;
}

export interface CreateAppointmentResponse {
  success: true;
  data: {
    bookingReference: string;
    status: string;
    service: string;
    mode: "in-clinic" | "online";
    preferredDate: string;
    preferredTime?: string;
    reminderOptIn?: boolean;
    createdAt: string;
  };
}

export function createAppointment(payload: CreateAppointmentPayload) {
  return requestJson<CreateAppointmentResponse>("/appointments", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/* -------------------------------------------------------------------------- */
/* Admin & Auth API                                                           */
/* -------------------------------------------------------------------------- */

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "clinic_admin" | "super_admin";
}

export type ClinicStatusMode = "follow_hours" | "force_open" | "force_closed";

export interface ClinicStatusData {
  mode: ClinicStatusMode;
  effectiveMode: ClinicStatusMode;
  isOpen: boolean | null;
  statusLabel: string;
  detail: string;
  hoursConfirmed: boolean;
  closureMessage: string;
  overrideExpiresAt: string | null;
  timezone: string;
  updatedAt: string;
}

export interface AdminDashboardStats {
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  completedAppointments: number;
  todaysAppointments: number;
  newEnquiries: number;
  publishedGalleryCount: number;
  clinicStatus: ClinicStatusData;
}

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "rescheduled"
  | "cancelled"
  | "completed"
  | "no-show";

export interface AdminAppointmentRecord {
  _id: string;
  bookingReference: string;
  service: string;
  mode: "in-clinic" | "online";
  patientName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime?: string;
  reminderOptIn?: boolean;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export type EnquiryStatus = "new" | "contacted" | "reviewed" | "resolved";
export type EnquirySource = "website" | "phone" | "whatsapp" | "walk-in";

export interface AdminEnquiryRecord {
  _id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  source: EnquirySource;
  status: EnquiryStatus;
  createdAt: string;
}

export interface GalleryItemRecord {
  _id: string;
  title: string;
  altText: string;
  label: string;
  imageUrl: string;
  order: number;
  isPublished?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface PaginatedData<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export function adminLogin(payload: { email: string; password: string }) {
  return requestJson<{ success: true; data: AdminUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function adminLogout() {
  return requestJson<{ success: true; data: { loggedOut: boolean } }>(
    "/auth/logout",
    { method: "POST" }
  );
}

export function fetchCurrentAdmin() {
  return requestJson<{ success: true; data: AdminUser }>("/auth/me", {
    cache: "no-store",
  });
}

export function fetchAdminDashboard() {
  return requestJson<{ success: true; data: AdminDashboardStats }>(
    "/admin/dashboard",
    { cache: "no-store" }
  );
}

export interface AdminListParams {
  status?: string;
  mode?: string;
  source?: string;
  search?: string;
  page?: number;
  limit?: number;
}

function buildQuery(params: AdminListParams): string {
  const qs = new URLSearchParams();
  if (params.status && params.status !== "all") qs.set("status", params.status);
  if (params.mode && params.mode !== "all") qs.set("mode", params.mode);
  if (params.source && params.source !== "all") qs.set("source", params.source);
  if (params.search?.trim()) qs.set("search", params.search.trim());
  if (params.page && params.page > 1) qs.set("page", String(params.page));
  if (params.limit) qs.set("limit", String(params.limit));
  const str = qs.toString();
  return str ? `?${str}` : "";
}

export function fetchAdminAppointments(params: AdminListParams = {}) {
  return requestJson<{
    success: true;
    data: PaginatedData<AdminAppointmentRecord>;
  }>(`/admin/appointments${buildQuery(params)}`, { cache: "no-store" });
}

export function updateAdminAppointmentStatus(
  id: string,
  status: AppointmentStatus
) {
  return requestJson<{ success: true; data: AdminAppointmentRecord }>(
    `/admin/appointments/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }
  );
}

export function fetchAdminEnquiries(params: AdminListParams = {}) {
  return requestJson<{
    success: true;
    data: PaginatedData<AdminEnquiryRecord>;
  }>(`/admin/enquiries${buildQuery(params)}`, { cache: "no-store" });
}

export function createManualAdminEnquiry(payload: {
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  source: EnquirySource;
  status?: EnquiryStatus;
}) {
  return requestJson<{ success: true; data: AdminEnquiryRecord }>(
    "/admin/enquiries",
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
}

export function updateAdminEnquiryStatus(id: string, status: EnquiryStatus) {
  return requestJson<{ success: true; data: AdminEnquiryRecord }>(
    `/admin/enquiries/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }
  );
}

export function fetchAdminGallery() {
  return requestJson<{ success: true; data: { items: GalleryItemRecord[] } }>(
    "/admin/gallery",
    { cache: "no-store" }
  );
}

export function uploadAdminGalleryImage(formData: FormData) {
  return requestJson<{ success: true; data: GalleryItemRecord }>(
    "/admin/gallery",
    {
      method: "POST",
      body: formData,
    }
  );
}

export function updateAdminGalleryItem(
  id: string,
  payload:
    | FormData
    | {
        title?: string;
        altText?: string;
        label?: string;
        isPublished?: boolean;
        order?: number;
      }
) {
  return requestJson<{ success: true; data: GalleryItemRecord }>(
    `/admin/gallery/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
    }
  );
}

export function reorderAdminGallery(ids: string[]) {
  return requestJson<{ success: true; data: { items: GalleryItemRecord[] } }>(
    "/admin/gallery/reorder",
    {
      method: "PATCH",
      body: JSON.stringify({ ids }),
    }
  );
}

export function deleteAdminGalleryItem(id: string) {
  return requestJson<{ success: true; data: { deletedId: string } }>(
    `/admin/gallery/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  );
}

export function fetchPublicGallery() {
  return requestJson<{ success: true; data: { items: GalleryItemRecord[] } }>(
    "/gallery",
    { cache: "no-store" }
  );
}

export function fetchAdminClinicStatus() {
  return requestJson<{ success: true; data: ClinicStatusData }>(
    "/admin/clinic-status",
    { cache: "no-store" }
  );
}

export function updateAdminClinicStatus(payload: {
  mode: ClinicStatusMode;
  hoursConfirmed?: boolean;
  closureMessage?: string;
  overrideExpiresAt?: string | null;
}) {
  return requestJson<{ success: true; data: ClinicStatusData }>(
    "/admin/clinic-status",
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    }
  );
}

export function fetchPublicClinicStatus() {
  return requestJson<{ success: true; data: ClinicStatusData }>(
    "/clinic-status",
    { cache: "no-store" }
  );
}

export type ServiceDestination = "skin-aesthetics" | "hair-care" | "wellness";
export type ServiceEntryType = "service" | "info";
export type ServicePriceType = "none" | "fixed" | "starts_from";
export type PublishStatus = "draft" | "published";
export type ProductCollection = "lip-care" | "hair-scalp-care" | "skincare";

export interface ServiceDestinationMeta {
  value: ServiceDestination;
  label: string;
  route: string;
  sectionDescription: string;
}

export interface AdminServiceInfoRecord {
  _id: string;
  entryType: ServiceEntryType;
  title: string;
  shortDescription: string;
  fullDetails: string;
  destination: ServiceDestination;
  imageUrl: string;
  imageFilename: string;
  imageAlt: string;
  priceType: ServicePriceType;
  priceAmount: number | null;
  order: number;
  status: PublishStatus;
  slug?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminProductRecord {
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
  imageAlt: string;
  secondaryImageUrl?: string;
  secondaryImageAlt?: string;
  featuredOnHome: boolean;
  order: number;
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

export function fetchAdminServices() {
  return requestJson<{
    success: true;
    data: {
      items: AdminServiceInfoRecord[];
      destinations: ServiceDestinationMeta[];
    };
  }>("/admin/services", { cache: "no-store" });
}

export function createAdminService(formData: FormData) {
  return requestJson<{ success: true; data: AdminServiceInfoRecord }>(
    "/admin/services",
    {
      method: "POST",
      body: formData,
    }
  );
}

export function updateAdminService(
  id: string,
  payload: FormData | { status?: PublishStatus; order?: number }
) {
  return requestJson<{ success: true; data: AdminServiceInfoRecord }>(
    `/admin/services/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
    }
  );
}

export function deleteAdminService(id: string) {
  return requestJson<{ success: true; data: { deleted: true; _id: string } }>(
    `/admin/services/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  );
}

export function fetchAdminProducts() {
  return requestJson<{
    success: true;
    data: { items: AdminProductRecord[]; categories: string[] };
  }>("/admin/products", { cache: "no-store" });
}

export function createAdminProduct(formData: FormData) {
  return requestJson<{ success: true; data: AdminProductRecord }>(
    "/admin/products",
    {
      method: "POST",
      body: formData,
    }
  );
}

export function updateAdminProduct(
  id: string,
  payload: FormData | { status?: PublishStatus; featuredOnHome?: boolean }
) {
  return requestJson<{ success: true; data: AdminProductRecord }>(
    `/admin/products/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
    }
  );
}

export function deleteAdminProduct(id: string) {
  return requestJson<{ success: true; data: { deleted: true; _id: string } }>(
    `/admin/products/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  );
}
