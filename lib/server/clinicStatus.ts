import type { ClinicStatusMode, StoredClinicSettings } from "./store";

export interface ComputedClinicStatus {
  mode: ClinicStatusMode;
  effectiveMode: ClinicStatusMode;
  isOpen: boolean | null;
  statusLabel: string;
  detail: string;
  hoursConfirmed: boolean;
  closureMessage: string;
  overrideExpiresAt: string | null;
  timezone: "Asia/Kolkata";
  updatedAt: string;
}

interface TimeRange {
  startMinutes: number;
  endMinutes: number;
}

const WEEKDAY_RANGES: TimeRange[] = [
  { startMinutes: 10 * 60, endMinutes: 14 * 60 }, // 10:00 AM - 2:00 PM
  { startMinutes: 17 * 60, endMinutes: 21 * 60 }, // 5:00 PM - 9:00 PM
];

const SUNDAY_RANGES: TimeRange[] = [
  { startMinutes: 10 * 60 + 30, endMinutes: 14 * 60 }, // 10:30 AM - 2:00 PM
];

function getISTClock(now = new Date()): { weekday: string; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourRaw = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minuteRaw = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const hour = hourRaw === 24 ? 0 : hourRaw;

  return { weekday, minutes: hour * 60 + minuteRaw };
}

export function computeClinicStatus(
  settings: StoredClinicSettings,
  now = new Date()
): ComputedClinicStatus {
  const isOverrideExpired =
    settings.overrideExpiresAt !== null &&
    Number.isFinite(Date.parse(settings.overrideExpiresAt)) &&
    now.getTime() >= Date.parse(settings.overrideExpiresAt);

  const effectiveMode: ClinicStatusMode =
    settings.mode !== "follow_hours" && isOverrideExpired
      ? "follow_hours"
      : settings.mode;

  if (effectiveMode === "force_open") {
    return {
      mode: settings.mode,
      effectiveMode,
      isOpen: true,
      statusLabel: "Open Now",
      detail:
        settings.closureMessage.trim() ||
        "Clinic is open for consultations.",
      hoursConfirmed: settings.hoursConfirmed,
      closureMessage: settings.closureMessage,
      overrideExpiresAt: isOverrideExpired ? null : settings.overrideExpiresAt,
      timezone: "Asia/Kolkata",
      updatedAt: settings.updatedAt,
    };
  }

  if (effectiveMode === "force_closed") {
    return {
      mode: settings.mode,
      effectiveMode,
      isOpen: false,
      statusLabel: "Closed",
      detail:
        settings.closureMessage.trim() ||
        "Clinic is currently closed. Future appointment requests are still welcome.",
      hoursConfirmed: settings.hoursConfirmed,
      closureMessage: settings.closureMessage,
      overrideExpiresAt: isOverrideExpired ? null : settings.overrideExpiresAt,
      timezone: "Asia/Kolkata",
      updatedAt: settings.updatedAt,
    };
  }

  // follow_hours
  if (!settings.hoursConfirmed) {
    return {
      mode: settings.mode,
      effectiveMode: "follow_hours",
      isOpen: null,
      statusLabel: "Call to confirm hours.",
      detail: "Please call +91 9361973647 to confirm today's consultation hours.",
      hoursConfirmed: false,
      closureMessage: settings.closureMessage,
      overrideExpiresAt: null,
      timezone: "Asia/Kolkata",
      updatedAt: settings.updatedAt,
    };
  }

  const { weekday, minutes } = getISTClock(now);
  const ranges = weekday === "Sun" ? SUNDAY_RANGES : WEEKDAY_RANGES;
  const openNow = ranges.some(
    (r) => minutes >= r.startMinutes && minutes < r.endMinutes
  );

  return {
    mode: settings.mode,
    effectiveMode: "follow_hours",
    isOpen: openNow,
    statusLabel: openNow ? "Open Now" : "Closed",
    detail: openNow
      ? "Open now (IST) for in-clinic & online consultations."
      : "Outside consultation hours (IST). Future appointment requests are open.",
    hoursConfirmed: true,
    closureMessage: settings.closureMessage,
    overrideExpiresAt: null,
    timezone: "Asia/Kolkata",
    updatedAt: settings.updatedAt,
  };
}
