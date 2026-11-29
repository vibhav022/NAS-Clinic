"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Calendar,
  LogOut,
  MessageSquare,
  RefreshCw,
} from "lucide-react";
import { SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LoadingState } from "@/components/ui/LoadingState";
import { cn } from "@/lib/utils";
import {
  adminLogout,
  ApiError,
  fetchAdminAppointments,
  fetchAdminDashboard,
  fetchAdminEnquiries,
  fetchCurrentAdmin,
  updateAdminAppointmentStatus,
  updateAdminEnquiryStatus,
  type AdminAppointmentRecord,
  type AdminDashboardStats,
  type AdminEnquiryRecord,
  type AdminUser,
  type AppointmentStatus,
  type EnquiryStatus,
} from "@/services";

const APPOINTMENT_STATUS_OPTIONS: AppointmentStatus[] = [
  "pending",
  "confirmed",
  "rescheduled",
  "cancelled",
  "completed",
  "no-show",
];

const ENQUIRY_STATUS_OPTIONS: EnquiryStatus[] = [
  "new",
  "reviewed",
  "resolved",
];

export function AdminDashboard() {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [appointments, setAppointments] = useState<AdminAppointmentRecord[]>(
    []
  );
  const [enquiries, setEnquiries] = useState<AdminEnquiryRecord[]>([]);
  const [activeTab, setActiveTab] = useState<"appointments" | "enquiries">(
    "appointments"
  );
  const [appointmentFilter, setAppointmentFilter] = useState<string>("all");
  const [enquiryFilter, setEnquiryFilter] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(
    async (apptStatus: string, enqStatus: string) => {
      setError(null);
      try {
        const [dashRes, apptRes, enqRes] = await Promise.all([
          fetchAdminDashboard(),
          fetchAdminAppointments(apptStatus),
          fetchAdminEnquiries(enqStatus),
        ]);
        setStats(dashRes.data);
        setAppointments(apptRes.data.items);
        setEnquiries(enqRes.data.items);
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
          router.replace("/admin/login");
          return;
        }
        setError(
          err instanceof ApiError
            ? err.message
            : "Failed to load admin dashboard data."
        );
      }
    },
    [router]
  );

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const me = await fetchCurrentAdmin();
        if (!active) return;
        setAdmin(me.data);
        await loadData("all", "all");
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
  }, [loadData, router]);

  async function handleAppointmentStatusChange(
    id: string,
    status: AppointmentStatus
  ) {
    try {
      await updateAdminAppointmentStatus(id, status);
      await loadData(appointmentFilter, enquiryFilter);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not update appointment."
      );
    }
  }

  async function handleEnquiryStatusChange(id: string, status: EnquiryStatus) {
    try {
      await updateAdminEnquiryStatus(id, status);
      await loadData(appointmentFilter, enquiryFilter);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not update enquiry."
      );
    }
  }

  async function handleLogout() {
    try {
      await adminLogout();
    } finally {
      router.replace("/admin/login");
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

  const statCards = [
    { label: "Total Appointments", value: stats?.totalAppointments ?? 0 },
    { label: "Pending Requests", value: stats?.pendingAppointments ?? 0 },
    { label: "Confirmed", value: stats?.confirmedAppointments ?? 0 },
    { label: "Today (IST)", value: stats?.todaysAppointments ?? 0 },
    { label: "New Enquiries", value: stats?.newEnquiries ?? 0 },
  ];

  return (
    <section className="w-full bg-[var(--color-surface-low)] py-12 sm:py-16">
      <Container>
        {/* Top Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-6">
          <div>
            <p className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-teal-dark)]">
              NAS Clinic Administration · {admin.role.replace("_", " ")}
            </p>
            <h1 className="mt-1 font-[family-name:var(--font-playfair)] text-[30px] font-normal text-[var(--color-navy)]">
              Welcome, {admin.name}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <SecondaryButton
              type="button"
              size="md"
              onClick={() => loadData(appointmentFilter, enquiryFilter)}
              leftIcon={<RefreshCw aria-hidden="true" className="h-4 w-4" />}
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
            className="mb-6 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-900"
          >
            <AlertCircle
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-red-600"
            />
            <span>{error}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {statCards.map((card) => (
            <div
              key={card.label}
              className="rounded-xl border border-[var(--color-border-hairline)] bg-white p-5"
            >
              <span className="block font-[family-name:var(--font-playfair)] text-[28px] text-[var(--color-navy)]">
                {card.value}
              </span>
              <span className="mt-1 block font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                {card.label}
              </span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("appointments")}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 font-[family-name:var(--font-manrope)] text-[13px] font-semibold transition-colors",
                activeTab === "appointments"
                  ? "bg-[var(--color-navy)] text-white"
                  : "border border-[var(--color-border-hairline)] bg-white text-[var(--color-charcoal)] hover:bg-[var(--color-surface-container)]"
              )}
            >
              <Calendar aria-hidden="true" className="h-4 w-4" />
              <span>Appointments ({appointments.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("enquiries")}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 font-[family-name:var(--font-manrope)] text-[13px] font-semibold transition-colors",
                activeTab === "enquiries"
                  ? "bg-[var(--color-navy)] text-white"
                  : "border border-[var(--color-border-hairline)] bg-white text-[var(--color-charcoal)] hover:bg-[var(--color-surface-container)]"
              )}
            >
              <MessageSquare aria-hidden="true" className="h-4 w-4" />
              <span>Enquiries ({enquiries.length})</span>
            </button>
          </div>

          {activeTab === "appointments" ? (
            <select
              aria-label="Filter appointments by status"
              value={appointmentFilter}
              onChange={(e) => {
                const next = e.target.value;
                setAppointmentFilter(next);
                loadData(next, enquiryFilter);
              }}
              className="rounded-lg border border-[var(--color-border-hairline)] bg-white px-3 py-2 text-[13px] text-[var(--color-charcoal)]"
            >
              <option value="all">All Statuses</option>
              {APPOINTMENT_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          ) : (
            <select
              aria-label="Filter enquiries by status"
              value={enquiryFilter}
              onChange={(e) => {
                const next = e.target.value;
                setEnquiryFilter(next);
                loadData(appointmentFilter, next);
              }}
              className="rounded-lg border border-[var(--color-border-hairline)] bg-white px-3 py-2 text-[13px] text-[var(--color-charcoal)]"
            >
              <option value="all">All Statuses</option>
              {ENQUIRY_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto rounded-2xl border border-[var(--color-border-hairline)] bg-white">
          {activeTab === "appointments" ? (
            appointments.length === 0 ? (
              <p className="p-8 text-center text-[14px] text-[var(--color-muted)]">
                No appointments found for this filter.
              </p>
            ) : (
              <table className="w-full min-w-[760px] text-left text-[14px]">
                <thead className="border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-muted)]">
                  <tr>
                    <th className="px-5 py-3.5">Reference</th>
                    <th className="px-5 py-3.5">Patient</th>
                    <th className="px-5 py-3.5">Service &amp; Mode</th>
                    <th className="px-5 py-3.5">Preferred Date</th>
                    <th className="px-5 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-hairline)]">
                  {appointments.map((appt) => (
                    <tr key={appt._id}>
                      <td className="px-5 py-4 font-mono text-[13px] font-semibold text-[var(--color-teal-dark)]">
                        {appt.bookingReference}
                      </td>
                      <td className="px-5 py-4">
                        <span className="block font-medium text-[var(--color-navy)]">
                          {appt.patientName}
                        </span>
                        <span className="text-[12px] text-[var(--color-muted)]">
                          {appt.phone} · {appt.email}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="block capitalize text-[var(--color-charcoal)]">
                          {appt.service.replace("-", " ")}
                        </span>
                        <span className="text-[12px] capitalize text-[var(--color-muted)]">
                          {appt.mode}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[var(--color-charcoal)]">
                        {appt.preferredDate}
                      </td>
                      <td className="px-5 py-4">
                        <select
                          aria-label={`Update status for ${appt.bookingReference}`}
                          value={appt.status}
                          onChange={(e) =>
                            handleAppointmentStatusChange(
                              appt._id,
                              e.target.value as AppointmentStatus
                            )
                          }
                          className="rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-2.5 py-1.5 text-[13px] capitalize text-[var(--color-navy)]"
                        >
                          {APPOINTMENT_STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : enquiries.length === 0 ? (
            <p className="p-8 text-center text-[14px] text-[var(--color-muted)]">
              No enquiries found for this filter.
            </p>
          ) : (
            <table className="w-full min-w-[760px] text-left text-[14px]">
              <thead className="border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-muted)]">
                <tr>
                  <th className="px-5 py-3.5">Visitor</th>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Message</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-hairline)]">
                {enquiries.map((enq) => (
                  <tr key={enq._id}>
                    <td className="px-5 py-4">
                      <span className="block font-medium text-[var(--color-navy)]">
                        {enq.name}
                      </span>
                      <span className="text-[12px] text-[var(--color-muted)]">
                        {enq.phone} · {enq.email}
                      </span>
                    </td>
                    <td className="px-5 py-4 capitalize text-[var(--color-charcoal)]">
                      {enq.subject.replace("-", " ")}
                    </td>
                    <td className="max-w-md px-5 py-4 text-[13px] text-[var(--color-muted)]">
                      {enq.message}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        aria-label={`Update enquiry status for ${enq.name}`}
                        value={enq.status}
                        onChange={(e) =>
                          handleEnquiryStatusChange(
                            enq._id,
                            e.target.value as EnquiryStatus
                          )
                        }
                        className="rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-2.5 py-1.5 text-[13px] capitalize text-[var(--color-navy)]"
                      >
                        {ENQUIRY_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Container>
    </section>
  );
}
