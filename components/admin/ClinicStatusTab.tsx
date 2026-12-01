"use client";

import { useState, type FormEvent } from "react";
import { Clock, Save } from "lucide-react";
import { PrimaryButton } from "@/components/ui/Button";
import {
  ApiError,
  updateAdminClinicStatus,
  type ClinicStatusData,
  type ClinicStatusMode,
} from "@/services";

interface ClinicStatusTabProps {
  statusData: ClinicStatusData | null;
  onRefresh: () => Promise<void>;
  onUnauthorized: () => void;
}

function toDatetimeLocalValue(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function ClinicStatusTab({
  statusData,
  onRefresh,
  onUnauthorized,
}: ClinicStatusTabProps) {
  const [mode, setMode] = useState<ClinicStatusMode>(
    statusData?.mode ?? "follow_hours"
  );
  const [hoursConfirmed, setHoursConfirmed] = useState<boolean>(
    statusData?.hoursConfirmed ?? false
  );
  const [closureMessage, setClosureMessage] = useState<string>(
    statusData?.closureMessage ?? ""
  );
  const [overrideExpiresAt, setOverrideExpiresAt] = useState<string>(
    toDatetimeLocalValue(statusData?.overrideExpiresAt ?? null)
  );
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setIsSaving(true);

    try {
      await updateAdminClinicStatus({
        mode,
        hoursConfirmed,
        closureMessage: closureMessage.trim(),
        overrideExpiresAt:
          mode !== "follow_hours" && overrideExpiresAt
            ? new Date(overrideExpiresAt).toISOString()
            : null,
      });
      setNotice("Clinic opening status updated across the website.");
      await onRefresh();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        onUnauthorized();
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not save clinic status."
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 shadow-sm lg:col-span-8"
      >
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-[22px] font-normal text-[var(--color-navy)]">
            Clinic Open / Closed Control
          </h2>
          <p className="mt-1 text-[13px] text-[var(--color-muted)]">
            Schedule calculations use <strong>Asia/Kolkata</strong> (IST). Closing the
            clinic for the day still allows visitors to submit future appointment
            requests.
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-900"
          >
            {error}
          </p>
        )}
        {notice && (
          <p
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-900"
          >
            {notice}
          </p>
        )}

        {/* Mode selection */}
        <fieldset className="space-y-3">
          <legend className="font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider text-[var(--color-navy)]">
            Opening Mode
          </legend>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                value: "follow_hours" as const,
                title: "Follow clinic hours",
                desc: "Automatic IST schedule",
              },
              {
                value: "force_open" as const,
                title: "Force open",
                desc: "Override to Open Now",
              },
              {
                value: "force_closed" as const,
                title: "Force closed",
                desc: "Override to Closed",
              },
            ].map((option) => (
              <label
                key={option.value}
                className={`cursor-pointer rounded-xl border p-4 transition-all ${
                  mode === option.value
                    ? "border-[var(--color-teal)] bg-[var(--color-clinical-blue)]/30"
                    : "border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] hover:border-[var(--color-teal)]/40"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="clinic-mode"
                    value={option.value}
                    checked={mode === option.value}
                    onChange={() => setMode(option.value)}
                    className="h-4 w-4 accent-[var(--color-teal)]"
                  />
                  <span className="font-[family-name:var(--font-manrope)] text-[13.5px] font-bold text-[var(--color-navy)]">
                    {option.title}
                  </span>
                </div>
                <p className="mt-1 pl-6 text-[12px] text-[var(--color-muted)]">
                  {option.desc}
                </p>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Hours confirmation */}
        <div className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={hoursConfirmed}
              onChange={(e) => setHoursConfirmed(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[var(--color-teal)]"
            />
            <div>
              <span className="block font-[family-name:var(--font-manrope)] text-[13.5px] font-semibold text-[var(--color-navy)]">
                Clinic consultation hours are confirmed
              </span>
              <span className="block text-[12px] text-[var(--color-muted)]">
                When unchecked in &ldquo;Follow clinic hours&rdquo; mode, the website
                displays &ldquo;Call to confirm hours.&rdquo;
              </span>
            </div>
          </label>
        </div>

        {/* Optional closure message & expiry */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="closure-message"
              className="mb-1.5 block font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-navy)]"
            >
              Optional Status / Closure Message
            </label>
            <input
              id="closure-message"
              type="text"
              maxLength={240}
              value={closureMessage}
              onChange={(e) => setClosureMessage(e.target.value)}
              placeholder="e.g. Closed today for a clinic holiday."
              className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px] text-[var(--color-navy)] outline-none focus:border-[var(--color-teal)]"
            />
          </div>

          <div>
            <label
              htmlFor="override-expiry"
              className="mb-1.5 block font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-navy)]"
            >
              Override Expiry (optional)
            </label>
            <input
              id="override-expiry"
              type="datetime-local"
              disabled={mode === "follow_hours"}
              value={overrideExpiresAt}
              onChange={(e) => setOverrideExpiresAt(e.target.value)}
              className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px] text-[var(--color-navy)] outline-none focus:border-[var(--color-teal)] disabled:opacity-50"
            />
          </div>
        </div>

        <PrimaryButton
          type="submit"
          size="md"
          disabled={isSaving}
          leftIcon={<Save className="h-4 w-4" />}
        >
          {isSaving ? "Saving..." : "Save Clinic Status"}
        </PrimaryButton>
      </form>

      {/* Live Public Preview */}
      <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 shadow-sm lg:col-span-4">
        <div className="mb-4 flex items-center gap-2 text-[var(--color-teal-dark)]">
          <Clock className="h-4 w-4" />
          <h3 className="font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider">
            Live Website Status
          </h3>
        </div>

        <div className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-4">
          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                statusData?.isOpen === true
                  ? "bg-emerald-500"
                  : statusData?.isOpen === false
                    ? "bg-rose-500"
                    : "bg-amber-500"
              }`}
            />
            <span className="font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[var(--color-navy)]">
              {statusData?.statusLabel ?? "Loading..."}
            </span>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-muted)]">
            {statusData?.detail}
          </p>
          {statusData?.overrideExpiresAt && (
            <p className="mt-2 text-[11px] text-[var(--color-outline)]">
              Override expires:{" "}
              {new Date(statusData.overrideExpiresAt).toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
