"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
} from "lucide-react";
import { ClinicStatusTab } from "@/components/admin/ClinicStatusTab";
import { GalleryManagerTab } from "@/components/admin/GalleryManagerTab";
import { ProductsManagerTab } from "@/components/admin/ProductsManagerTab";
import { ServicesInfoManagerTab } from "@/components/admin/ServicesInfoManagerTab";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LoadingState } from "@/components/ui/LoadingState";
import { cn } from "@/lib/utils";
import {
  adminLogout,
  ApiError,
  createManualAdminEnquiry,
  fetchAdminAppointments,
  fetchAdminClinicStatus,
  fetchAdminDashboard,
  fetchAdminEnquiries,
  fetchAdminGallery,
  fetchAdminProducts,
  fetchAdminServices,
  fetchCurrentAdmin,
  updateAdminAppointmentStatus,
  updateAdminEnquiryStatus,
  type AdminAppointmentRecord,
  type AdminDashboardStats,
  type AdminEnquiryRecord,
  type AdminProductRecord,
  type AdminServiceInfoRecord,
  type AdminUser,
  type AppointmentStatus,
  type ClinicStatusData,
  type EnquirySource,
  type EnquiryStatus,
  type GalleryItemRecord,
  type ServiceDestinationMeta,
} from "@/services";

type DashboardTab =
  | "overview"
  | "appointments"
  | "enquiries"
  | "gallery"
  | "services"
  | "products"
  | "clinic-status";

const APPOINTMENT_STATUS_OPTIONS: AppointmentStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "rescheduled",
  "cancelled",
  "no-show",
];

const ENQUIRY_STATUS_OPTIONS: EnquiryStatus[] = [
  "new",
  "contacted",
  "reviewed",
  "resolved",
];

const ENQUIRY_SOURCE_OPTIONS: EnquirySource[] = [
  "website",
  "phone",
  "whatsapp",
  "walk-in",
];

const ENQUIRY_SUBJECT_OPTIONS = [
  { value: "general", label: "General Enquiry" },
  { value: "homoeopathy", label: "Classical Homoeopathy" },
  { value: "aesthetics", label: "Skin & Aesthetics" },
  { value: "hair", label: "Hair & Scalp Care" },
  { value: "wellness", label: "Women's Wellness" },
  { value: "al-beauty", label: "AL Beauty Products" },
];

const PAGE_SIZE = 10;

export function AdminDashboard() {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);

  const [appointments, setAppointments] = useState<AdminAppointmentRecord[]>([]);
  const [apptPagination, setApptPagination] = useState({
    page: 1,
    total: 0,
    totalPages: 1,
  });

  const [enquiries, setEnquiries] = useState<AdminEnquiryRecord[]>([]);
  const [enqPagination, setEnqPagination] = useState({
    page: 1,
    total: 0,
    totalPages: 1,
  });

  const [galleryItems, setGalleryItems] = useState<GalleryItemRecord[]>([]);
  const [serviceItems, setServiceItems] = useState<AdminServiceInfoRecord[]>([]);
  const [serviceDestinations, setServiceDestinations] = useState<
    ServiceDestinationMeta[]
  >([]);
  const [productItems, setProductItems] = useState<AdminProductRecord[]>([]);
  const [productCategories, setProductCategories] = useState<string[]>([]);
  const [clinicStatus, setClinicStatus] = useState<ClinicStatusData | null>(null);

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");

  // Appointments filters
  const [appointmentStatus, setAppointmentStatus] = useState<string>("all");
  const [appointmentMode, setAppointmentMode] = useState<string>("all");
  const [appointmentSearch, setAppointmentSearch] = useState<string>("");
  const [appointmentPage, setAppointmentPage] = useState<number>(1);

  // Enquiries filters
  const [enquiryStatus, setEnquiryStatus] = useState<string>("all");
  const [enquirySource, setEnquirySource] = useState<string>("all");
  const [enquirySearch, setEnquirySearch] = useState<string>("");
  const [enquiryPage, setEnquiryPage] = useState<number>(1);

  // Manual enquiry modal/panel
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualName, setManualName] = useState("");
  const [manualPhone, setManualPhone] = useState("");
  const [manualEmail, setManualEmail] = useState("");
  const [manualSubject, setManualSubject] = useState("general");
  const [manualSource, setManualSource] = useState<EnquirySource>("phone");
  const [manualMessage, setManualMessage] = useState("");
  const [isCreatingEnquiry, setIsCreatingEnquiry] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUnauthorized = useCallback(() => {
    router.replace("/admin/login?expired=1");
  }, [router]);

  const loadAll = useCallback(async () => {
    try {
      const [dashRes, apptRes, enqRes, galRes, statusRes, svcRes, prodRes] =
        await Promise.all([
          fetchAdminDashboard(),
          fetchAdminAppointments({
            status: appointmentStatus,
            mode: appointmentMode,
            search: appointmentSearch,
            page: appointmentPage,
            limit: PAGE_SIZE,
          }),
          fetchAdminEnquiries({
            status: enquiryStatus,
            source: enquirySource,
            search: enquirySearch,
            page: enquiryPage,
            limit: PAGE_SIZE,
          }),
          fetchAdminGallery(),
          fetchAdminClinicStatus(),
          fetchAdminServices(),
          fetchAdminProducts(),
        ]);

      setError(null);
      setStats(dashRes.data);
      setAppointments(apptRes.data.items);
      setApptPagination({
        page: apptRes.data.pagination.page,
        total: apptRes.data.pagination.total,
        totalPages: apptRes.data.pagination.totalPages,
      });
      setEnquiries(enqRes.data.items);
      setEnqPagination({
        page: enqRes.data.pagination.page,
        total: enqRes.data.pagination.total,
        totalPages: enqRes.data.pagination.totalPages,
      });
      setGalleryItems(galRes.data.items);
      setServiceItems(svcRes.data.items);
      setServiceDestinations(svcRes.data.destinations);
      setProductItems(prodRes.data.items);
      setProductCategories(prodRes.data.categories);
      setClinicStatus(statusRes.data);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        handleUnauthorized();
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Failed to load admin dashboard data."
      );
    }
  }, [
    appointmentMode,
    appointmentPage,
    appointmentSearch,
    appointmentStatus,
    enquiryPage,
    enquirySearch,
    enquirySource,
    enquiryStatus,
    handleUnauthorized,
  ]);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const me = await fetchCurrentAdmin();
        if (!active) return;
        setAdmin(me.data);
      } catch {
        if (active) {
          router.replace("/admin/login");
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [router]);

  useEffect(() => {
    if (!admin) return;
    let cancelled = false;
    async function sync() {
      if (!cancelled) {
        await loadAll();
      }
    }
    void sync();
    return () => {
      cancelled = true;
    };
  }, [admin, loadAll]);

  async function handleRefresh() {
    setIsRefreshing(true);
    await loadAll();
    setIsRefreshing(false);
  }

  async function handleAppointmentStatusChange(
    id: string,
    status: AppointmentStatus
  ) {
    try {
      await updateAdminAppointmentStatus(id, status);
      await loadAll();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        handleUnauthorized();
        return;
      }
      setError(
        err instanceof ApiError ? err.message : "Could not update appointment."
      );
    }
  }

  async function handleEnquiryStatusChange(id: string, status: EnquiryStatus) {
    try {
      await updateAdminEnquiryStatus(id, status);
      await loadAll();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        handleUnauthorized();
        return;
      }
      setError(
        err instanceof ApiError ? err.message : "Could not update enquiry."
      );
    }
  }

  async function handleCreateManualEnquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!manualName.trim() || !manualPhone.trim() || !manualMessage.trim()) {
      setError("Please fill in patient name, phone number, and enquiry notes.");
      return;
    }
    setIsCreatingEnquiry(true);
    try {
      await createManualAdminEnquiry({
        name: manualName.trim(),
        phone: manualPhone.trim(),
        email: manualEmail.trim(),
        subject: manualSubject,
        message: manualMessage.trim(),
        source: manualSource,
        status: "contacted",
      });
      setManualName("");
      setManualPhone("");
      setManualEmail("");
      setManualSubject("general");
      setManualSource("phone");
      setManualMessage("");
      setShowManualForm(false);
      setEnquiryPage(1);
      await loadAll();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        handleUnauthorized();
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not save manual enquiry."
      );
    } finally {
      setIsCreatingEnquiry(false);
    }
  }

  async function handleLogout() {
    try {
      await adminLogout();
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  }

  if (isLoading || !admin) {
    return (
      <section className="w-full bg-[var(--color-surface-low)] py-24">
        <Container>
          <LoadingState label="Verifying clinic session..." />
        </Container>
      </section>
    );
  }

  const tabs: { id: DashboardTab; label: string; icon: typeof LayoutDashboard }[] =
    [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "appointments", label: "Appointments", icon: Calendar },
      { id: "enquiries", label: "Enquiries", icon: MessageSquare },
      { id: "gallery", label: "Gallery", icon: ImageIcon },
      { id: "services", label: "Services & Info", icon: FileText },
      { id: "products", label: "Products", icon: ShoppingBag },
      { id: "clinic-status", label: "Clinic Status", icon: Clock },
    ];

  return (
    <section className="w-full bg-[var(--color-surface-low)] py-8 sm:py-12">
      <Container>
        {/* Top Bar */}
        <div className="mb-8 flex flex-col gap-4 border-b border-[var(--color-border-hairline)] pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-teal-dark)]">
              NAS Clinic Operations Portal
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-[28px] font-normal text-[var(--color-navy)] sm:text-[34px]">
              Welcome, {admin.name}
            </h1>
            <p className="text-[13px] text-[var(--color-muted)]">
              Signed in as {admin.email} ({admin.role})
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SecondaryButton
              type="button"
              size="md"
              onClick={handleRefresh}
              leftIcon={
                <RefreshCw
                  aria-hidden="true"
                  className={cn("h-4 w-4", isRefreshing && "animate-spin")}
                />
              }
            >
              Refresh
            </SecondaryButton>
            <SecondaryButton
              type="button"
              size="md"
              onClick={handleLogout}
              leftIcon={<LogOut aria-hidden="true" className="h-4 w-4" />}
            >
              Sign Out
            </SecondaryButton>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-[13px] text-red-900"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
            />
            <span>{error}</span>
          </div>
        )}

        {/* Tab Navigation (scrollable on mobile) */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 py-2 font-[family-name:var(--font-manrope)] text-[13px] font-semibold transition-colors",
                activeTab === tab.id
                  ? "bg-[var(--color-navy)] text-white"
                  : "border border-[var(--color-border-hairline)] bg-white text-[var(--color-muted)] hover:text-[var(--color-navy)]"
              )}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && stats && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: "Total Bookings", value: stats.totalAppointments },
                { label: "Pending", value: stats.pendingAppointments },
                { label: "Confirmed", value: stats.confirmedAppointments },
                { label: "Completed", value: stats.completedAppointments },
                { label: "Today (IST)", value: stats.todaysAppointments },
                { label: "New Enquiries", value: stats.newEnquiries },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-5 shadow-sm"
                >
                  <p className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-muted)]">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-playfair)] text-[30px] font-normal text-[var(--color-navy)]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-[family-name:var(--font-playfair)] text-[20px] text-[var(--color-navy)]">
                    Clinic Opening Status
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("clinic-status")}
                    className="text-[13px] font-semibold text-[var(--color-teal-dark)] hover:underline"
                  >
                    Manage →
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      stats.clinicStatus.isOpen === true
                        ? "bg-emerald-500"
                        : stats.clinicStatus.isOpen === false
                          ? "bg-rose-500"
                          : "bg-amber-500"
                    )}
                  />
                  <span className="font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[var(--color-navy)]">
                    {stats.clinicStatus.statusLabel}
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-[var(--color-muted)]">
                  {stats.clinicStatus.detail}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-[family-name:var(--font-playfair)] text-[20px] text-[var(--color-navy)]">
                    Published Gallery
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("gallery")}
                    className="text-[13px] font-semibold text-[var(--color-teal-dark)] hover:underline"
                  >
                    Open Manager →
                  </button>
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-[30px] text-[var(--color-navy)]">
                  {stats.publishedGalleryCount}
                </p>
                <p className="mt-1 text-[13px] text-[var(--color-muted)]">
                  Live photographs visible on the public clinic gallery.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* APPOINTMENTS TAB */}
        {activeTab === "appointments" && (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-outline)]" />
                <input
                  type="search"
                  value={appointmentSearch}
                  onChange={(e) => {
                    setAppointmentSearch(e.target.value);
                    setAppointmentPage(1);
                  }}
                  placeholder="Search name, phone, email, or reference..."
                  className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] py-2.5 pl-10 pr-4 text-[13.5px] text-[var(--color-navy)] outline-none focus:border-[var(--color-teal)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Filter by appointment status"
                  value={appointmentStatus}
                  onChange={(e) => {
                    setAppointmentStatus(e.target.value);
                    setAppointmentPage(1);
                  }}
                  className="min-h-[44px] rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3 py-2 text-[13px] font-semibold text-[var(--color-navy)]"
                >
                  <option value="all">All Statuses</option>
                  {APPOINTMENT_STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by consultation mode"
                  value={appointmentMode}
                  onChange={(e) => {
                    setAppointmentMode(e.target.value);
                    setAppointmentPage(1);
                  }}
                  className="min-h-[44px] rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3 py-2 text-[13px] font-semibold text-[var(--color-navy)]"
                >
                  <option value="all">All Modes</option>
                  <option value="in-clinic">In-Clinic</option>
                  <option value="online">Online</option>
                </select>
              </div>
            </div>

            {appointments.length === 0 ? (
              <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-10 text-center text-[14px] text-[var(--color-muted)]">
                No appointments match the selected filters.
              </div>
            ) : (
              <>
                {/* Mobile cards */}
                <div className="space-y-3 lg:hidden">
                  {appointments.map((appt) => (
                    <div
                      key={appt._id}
                      className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[12px] font-bold text-[var(--color-teal-dark)]">
                            {appt.bookingReference}
                          </span>
                          <h3 className="font-semibold text-[var(--color-navy)]">
                            {appt.patientName}
                          </h3>
                        </div>
                        <span className="rounded-full bg-[var(--color-surface-container)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--color-navy)]">
                          {appt.status}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-[var(--color-muted)]">
                        {appt.phone} &middot; {appt.email}
                      </p>
                      <p className="mt-1 text-[13px] text-[var(--color-navy)]">
                        {appt.service} ({appt.mode}) &middot;{" "}
                        {appt.preferredDate}{" "}
                        {appt.preferredTime ? `at ${appt.preferredTime}` : ""}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--color-border-hairline)] pt-3">
                        {appt.status === "pending" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleAppointmentStatusChange(appt._id, "confirmed")
                            }
                            className="min-h-[40px] rounded-lg bg-[var(--color-teal)] px-3 py-1.5 text-[12px] font-semibold text-white"
                          >
                            Confirm
                          </button>
                        )}
                        {appt.status !== "completed" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleAppointmentStatusChange(appt._id, "completed")
                            }
                            className="min-h-[40px] rounded-lg bg-emerald-600 px-3 py-1.5 text-[12px] font-semibold text-white"
                          >
                            Mark Completed
                          </button>
                        )}
                        <select
                          aria-label={`Status for ${appt.patientName}`}
                          value={appt.status}
                          onChange={(e) =>
                            handleAppointmentStatusChange(
                              appt._id,
                              e.target.value as AppointmentStatus
                            )
                          }
                          className="min-h-[40px] rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--color-navy)]"
                        >
                          {APPOINTMENT_STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop table */}
                <div className="hidden overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white shadow-sm lg:block">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13px]">
                      <thead className="border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-muted)]">
                        <tr>
                          <th className="px-4 py-3.5">Reference</th>
                          <th className="px-4 py-3.5">Patient</th>
                          <th className="px-4 py-3.5">Service &amp; Mode</th>
                          <th className="px-4 py-3.5">Requested Date &amp; Time</th>
                          <th className="px-4 py-3.5">Status</th>
                          <th className="px-4 py-3.5">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-border-hairline)]">
                        {appointments.map((appt) => (
                          <tr
                            key={appt._id}
                            className="hover:bg-[var(--color-surface-ivory)]"
                          >
                            <td className="px-4 py-3.5 font-mono text-[12px] font-bold text-[var(--color-teal-dark)]">
                              {appt.bookingReference}
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="font-semibold text-[var(--color-navy)]">
                                {appt.patientName}
                              </p>
                              <p className="text-[12px] text-[var(--color-muted)]">
                                {appt.phone} &middot; {appt.email}
                              </p>
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="font-medium capitalize text-[var(--color-navy)]">
                                {appt.service}
                              </p>
                              <p className="text-[12px] capitalize text-[var(--color-muted)]">
                                {appt.mode}
                              </p>
                            </td>
                            <td className="px-4 py-3.5 font-medium text-[var(--color-navy)]">
                              <span>{appt.preferredDate}</span>
                              {appt.preferredTime ? (
                                <span className="block text-[12px] text-[var(--color-muted)]">
                                  {appt.preferredTime}
                                </span>
                              ) : null}
                            </td>
                            <td className="px-4 py-3.5">
                              <select
                                aria-label={`Status for ${appt.patientName}`}
                                value={appt.status}
                                onChange={(e) =>
                                  handleAppointmentStatusChange(
                                    appt._id,
                                    e.target.value as AppointmentStatus
                                  )
                                }
                                className="rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--color-navy)]"
                              >
                                {APPOINTMENT_STATUS_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-2">
                                {appt.status === "pending" && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleAppointmentStatusChange(
                                        appt._id,
                                        "confirmed"
                                      )
                                    }
                                    className="rounded-lg bg-[var(--color-teal)] px-2.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[var(--color-teal-dark)]"
                                  >
                                    Confirm
                                  </button>
                                )}
                                {appt.status !== "completed" && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleAppointmentStatusChange(
                                        appt._id,
                                        "completed"
                                      )
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[12px] font-semibold text-white hover:bg-emerald-700"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    <span>Complete</span>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* Pagination */}
            <div className="flex items-center justify-between rounded-xl border border-[var(--color-border-hairline)] bg-white px-4 py-3 text-[13px]">
              <span className="text-[var(--color-muted)]">
                Page {apptPagination.page} of {apptPagination.totalPages} (
                {apptPagination.total} total)
              </span>
              <div className="flex gap-2">
                <SecondaryButton
                  type="button"
                  size="md"
                  disabled={apptPagination.page <= 1}
                  onClick={() => setAppointmentPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 text-[12px]"
                >
                  Previous
                </SecondaryButton>
                <SecondaryButton
                  type="button"
                  size="md"
                  disabled={apptPagination.page >= apptPagination.totalPages}
                  onClick={() => setAppointmentPage((p) => p + 1)}
                  className="px-3 py-1.5 text-[12px]"
                >
                  Next
                </SecondaryButton>
              </div>
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-outline)]" />
                <input
                  type="search"
                  value={enquirySearch}
                  onChange={(e) => {
                    setEnquirySearch(e.target.value);
                    setEnquiryPage(1);
                  }}
                  placeholder="Search name, phone, email, subject, or message..."
                  className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] py-2.5 pl-10 pr-4 text-[13.5px] text-[var(--color-navy)] outline-none focus:border-[var(--color-teal)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Filter by enquiry status"
                  value={enquiryStatus}
                  onChange={(e) => {
                    setEnquiryStatus(e.target.value);
                    setEnquiryPage(1);
                  }}
                  className="min-h-[44px] rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3 py-2 text-[13px] font-semibold text-[var(--color-navy)]"
                >
                  <option value="all">All Statuses</option>
                  {ENQUIRY_STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by enquiry source"
                  value={enquirySource}
                  onChange={(e) => {
                    setEnquirySource(e.target.value);
                    setEnquiryPage(1);
                  }}
                  className="min-h-[44px] rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3 py-2 text-[13px] font-semibold text-[var(--color-navy)]"
                >
                  <option value="all">All Sources</option>
                  {ENQUIRY_SOURCE_OPTIONS.map((src) => (
                    <option key={src} value={src}>
                      {src.charAt(0).toUpperCase() + src.slice(1)}
                    </option>
                  ))}
                </select>

                <PrimaryButton
                  type="button"
                  size="md"
                  leftIcon={<Plus className="h-4 w-4" />}
                  onClick={() => setShowManualForm((prev) => !prev)}
                >
                  Log Call / Walk-in
                </PrimaryButton>
              </div>
            </div>

            {showManualForm && (
              <form
                onSubmit={handleCreateManualEnquiry}
                className="space-y-4 rounded-2xl border border-[var(--color-teal)]/30 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-playfair)] text-[20px] text-[var(--color-navy)]">
                    Add Manual Enquiry (Call / WhatsApp / Walk-in)
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowManualForm(false)}
                    className="text-[13px] font-semibold text-[var(--color-muted)]"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <input
                    type="text"
                    placeholder="Patient Name *"
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px]"
                  />
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    value={manualEmail}
                    onChange={(e) => setManualEmail(e.target.value)}
                    className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px]"
                  />
                  <select
                    aria-label="Enquiry source"
                    value={manualSource}
                    onChange={(e) =>
                      setManualSource(e.target.value as EnquirySource)
                    }
                    className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px]"
                  >
                    <option value="phone">Phone Call</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="walk-in">Walk-in</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <select
                    aria-label="Enquiry subject"
                    value={manualSubject}
                    onChange={(e) => setManualSubject(e.target.value)}
                    className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px]"
                  >
                    {ENQUIRY_SUBJECT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Enquiry details / notes *"
                    value={manualMessage}
                    onChange={(e) => setManualMessage(e.target.value)}
                    className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px] sm:col-span-2"
                  />
                </div>

                <PrimaryButton
                  type="submit"
                  size="md"
                  disabled={isCreatingEnquiry}
                >
                  {isCreatingEnquiry ? "Saving..." : "Save Enquiry"}
                </PrimaryButton>
              </form>
            )}

            {enquiries.length === 0 ? (
              <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-10 text-center text-[14px] text-[var(--color-muted)]">
                No enquiries match the selected filters.
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div
                    key={enq._id}
                    className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-[var(--color-navy)]">
                            {enq.name}
                          </h3>
                          <span className="rounded bg-[var(--color-clinical-blue)]/50 px-2 py-0.5 text-[11px] font-bold uppercase text-[var(--color-teal-dark)]">
                            {enq.subject}
                          </span>
                          <span className="rounded bg-[var(--color-surface-container)] px-2 py-0.5 text-[11px] font-semibold uppercase text-[var(--color-navy)]">
                            {enq.source ?? "website"}
                          </span>
                          <span className="text-[12px] text-[var(--color-outline)]">
                            {new Date(enq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="mt-1 break-words text-[13px] text-[var(--color-muted)]">
                          {enq.phone}
                          {enq.email ? ` · ${enq.email}` : ""}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {enq.status === "new" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleEnquiryStatusChange(enq._id, "contacted")
                            }
                            className="min-h-[38px] rounded-lg bg-[var(--color-teal)] px-3 py-1.5 text-[12px] font-semibold text-white"
                          >
                            Mark Contacted
                          </button>
                        )}
                        {enq.status !== "resolved" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleEnquiryStatusChange(enq._id, "resolved")
                            }
                            className="min-h-[38px] rounded-lg bg-emerald-600 px-3 py-1.5 text-[12px] font-semibold text-white"
                          >
                            Mark Resolved
                          </button>
                        )}
                        <select
                          aria-label={`Status for ${enq.name}`}
                          value={enq.status}
                          onChange={(e) =>
                            handleEnquiryStatusChange(
                              enq._id,
                              e.target.value as EnquiryStatus
                            )
                          }
                          className="min-h-[38px] rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--color-navy)]"
                        >
                          {ENQUIRY_STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-charcoal)]">
                      {enq.message}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between rounded-xl border border-[var(--color-border-hairline)] bg-white px-4 py-3 text-[13px]">
              <span className="text-[var(--color-muted)]">
                Page {enqPagination.page} of {enqPagination.totalPages} (
                {enqPagination.total} total)
              </span>
              <div className="flex gap-2">
                <SecondaryButton
                  type="button"
                  size="md"
                  disabled={enqPagination.page <= 1}
                  onClick={() => setEnquiryPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 text-[12px]"
                >
                  Previous
                </SecondaryButton>
                <SecondaryButton
                  type="button"
                  size="md"
                  disabled={enqPagination.page >= enqPagination.totalPages}
                  onClick={() => setEnquiryPage((p) => p + 1)}
                  className="px-3 py-1.5 text-[12px]"
                >
                  Next
                </SecondaryButton>
              </div>
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === "gallery" && (
          <GalleryManagerTab
            items={galleryItems}
            onRefresh={loadAll}
            onUnauthorized={handleUnauthorized}
          />
        )}

        {/* SERVICES & INFO TAB */}
        {activeTab === "services" && (
          <ServicesInfoManagerTab
            items={serviceItems}
            destinations={serviceDestinations}
            onRefresh={loadAll}
            onUnauthorized={handleUnauthorized}
          />
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <ProductsManagerTab
            items={productItems}
            categories={productCategories}
            onRefresh={loadAll}
            onUnauthorized={handleUnauthorized}
          />
        )}

        {/* CLINIC STATUS TAB */}
        {activeTab === "clinic-status" && (
          <ClinicStatusTab
            statusData={clinicStatus}
            onRefresh={loadAll}
            onUnauthorized={handleUnauthorized}
          />
        )}
      </Container>
    </section>
  );
}
