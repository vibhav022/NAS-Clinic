export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api";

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
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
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

export interface AdminDashboardStats {
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  todaysAppointments: number;
  newEnquiries: number;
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

export type EnquiryStatus = "new" | "reviewed" | "resolved";

export interface AdminEnquiryRecord {
  _id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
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
  return requestJson<{ success: true; data: AdminUser }>("/auth/me");
}

export function fetchAdminDashboard() {
  return requestJson<{ success: true; data: AdminDashboardStats }>(
    "/admin/dashboard"
  );
}

export function fetchAdminAppointments(status?: string) {
  const query = status && status !== "all" ? `?status=${encodeURIComponent(status)}` : "";
  return requestJson<{
    success: true;
    data: PaginatedData<AdminAppointmentRecord>;
  }>(`/admin/appointments${query}`);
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

export function fetchAdminEnquiries(status?: string) {
  const query = status && status !== "all" ? `?status=${encodeURIComponent(status)}` : "";
  return requestJson<{
    success: true;
    data: PaginatedData<AdminEnquiryRecord>;
  }>(`/admin/enquiries${query}`);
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
