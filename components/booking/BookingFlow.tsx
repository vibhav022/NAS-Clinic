"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Flower2,
  Leaf,
  MapPin,
  Sparkles,
  Star,
  Video,
  Wind,
} from "lucide-react";
import { DateStripPicker } from "@/components/booking/DateStripPicker";
import { DoctorCard } from "@/components/booking/DoctorCard";
import { ReminderToggle } from "@/components/booking/ReminderToggle";
import { TimeSlotGrid } from "@/components/booking/TimeSlotGrid";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  getAvailableSlotsForDate,
  getTodayIST,
  getUpcomingDays,
} from "@/lib/bookingSlots";
import { cn } from "@/lib/utils";
import { ApiError, createAppointment } from "@/services";

const SERVICES = [
  {
    id: "homoeopathy",
    title: "Classical Homoeopathy",
    description: "Constitutional case-taking for chronic skin, immunity & systemic care.",
    icon: Leaf,
    accent: "from-teal-50 to-cyan-50",
    iconColor: "text-teal-700",
    iconBg: "bg-teal-100",
  },
  {
    id: "skin-aesthetics",
    title: "Skin & Aesthetics",
    description: "Dermoscopic assessment, HydraFacial MD, peels & scar remodeling.",
    icon: Flower2,
    accent: "from-rose-50 to-pink-50",
    iconColor: "text-rose-700",
    iconBg: "bg-rose-100",
  },
  {
    id: "hair-care",
    title: "Hair & Scalp Care",
    description: "Hair & Scalp diagnostics & targeted scalp restoration protocols.",
    icon: Wind,
    accent: "from-amber-50 to-yellow-50",
    iconColor: "text-amber-700",
    iconBg: "bg-amber-100",
  },
  {
    id: "wellness",
    title: "Women's Wellness",
    description: "Thyroid, PCOS, hormonal balance & restorative nutrition care.",
    icon: Star,
    accent: "from-violet-50 to-purple-50",
    iconColor: "text-violet-700",
    iconBg: "bg-violet-100",
  },
  {
    id: "online",
    title: "Online Consultation",
    description: "Comprehensive video consultation with Dr. Alfia from anywhere.",
    icon: Video,
    accent: "from-sky-50 to-blue-50",
    iconColor: "text-sky-700",
    iconBg: "bg-sky-100",
  },
];

const MODES = [
  {
    id: "in-clinic",
    label: "In-Clinic Visit",
    detail: CLINIC_CONFIG.location.shortAddress,
    icon: MapPin,
  },
  {
    id: "online",
    label: "Online Video Call",
    detail: "Link shared upon confirmation",
    icon: Video,
  },
] as const;

interface BookingValues {
  service: string;
  mode: "in-clinic" | "online";
  name: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  reminderOptIn: boolean;
  notes: string;
}

type BookingErrors = Partial<Record<keyof BookingValues, string>>;

function normalisePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

export function BookingFlow() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");
  const serviceParam = searchParams.get("service");

  const initialMode = modeParam === "online" ? "online" : "in-clinic";
  const isValidService =
    serviceParam !== null && SERVICES.some((s) => s.id === serviceParam);
  const initialService = isValidService
    ? serviceParam
    : initialMode === "online"
      ? "online"
      : "homoeopathy";

  const upcomingDays = useMemo(() => getUpcomingDays(14), []);
  const initialDate = upcomingDays[0]?.dateStr ?? getTodayIST();

  const [values, setValues] = useState<BookingValues>({
    service: initialService,
    mode: initialMode,
    name: "",
    phone: "",
    email: "",
    preferredDate: initialDate,
    preferredTime: "",
    reminderOptIn: true,
    notes: "",
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  // Available slots dynamically computed for selected date
  const availableSlots = useMemo(() => {
    return getAvailableSlotsForDate(values.preferredDate);
  }, [values.preferredDate]);

  function handleDateChange(newDate: string) {
    setValues((prev) => {
      // Check if current slot is available in the new date
      const slots = getAvailableSlotsForDate(newDate);
      const isStillAvailable = slots.some(
        (s) => s.label === prev.preferredTime && s.available
      );
      return {
        ...prev,
        preferredDate: newDate,
        preferredTime: isStillAvailable ? prev.preferredTime : "",
      };
    });
    setErrors((prev) => ({ ...prev, preferredDate: undefined }));
  }

  function handleSlotChange(slotLabel: string) {
    setValues((prev) => ({ ...prev, preferredTime: slotLabel }));
    setErrors((prev) => ({ ...prev, preferredTime: undefined }));
  }

  function validate(data: BookingValues): BookingErrors {
    const nextErrors: BookingErrors = {};
    if (!data.service) {
      nextErrors.service = "Please select a consultation service.";
    }
    if (!data.preferredDate) {
      nextErrors.preferredDate = "Please select an appointment date.";
    }
    if (!data.preferredTime) {
      nextErrors.preferredTime = "Please select an available time slot.";
    }
    if (!data.name.trim()) {
      nextErrors.name = "Please enter the patient's full name.";
    }
    if (normalisePhoneDigits(data.phone).length !== 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    return nextErrors;
  }

  const selectedServiceLabel =
    SERVICES.find((s) => s.id === values.service)?.title ?? values.service;

  function buildWhatsAppBookingUrl(reference?: string) {
    const lines = [
      "Hello NAS Clinic, I would like to confirm my appointment.",
      reference ? `Reference: ${reference}` : null,
      `Doctor: ${CLINIC_CONFIG.doctor.name}`,
      `Service: ${selectedServiceLabel}`,
      `Mode: ${values.mode === "online" ? "Online Consultation" : "In-Clinic (R.S. Puram)"}`,
      `Date: ${values.preferredDate}`,
      `Slot: ${values.preferredTime}`,
      `Patient: ${values.name.trim()}`,
      `Phone: ${normalisePhoneDigits(values.phone)}`,
      `Email: ${values.email.trim().toLowerCase()}`,
    ].filter(Boolean);

    return CLINIC_CONFIG.getWhatsAppUrl(lines.join("\n"));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await createAppointment({
        service: values.service,
        mode: values.mode,
        patientName: values.name.trim(),
        phone: normalisePhoneDigits(values.phone),
        email: values.email.trim().toLowerCase(),
        preferredDate: values.preferredDate,
        preferredTime: values.preferredTime,
        reminderOptIn: values.reminderOptIn,
        notes: values.notes.trim(),
      });
      setBookingRef(response.data.bookingReference);
    } catch (error) {
      setSubmitError(
        error instanceof ApiError
          ? error.message
          : "Unable to submit your appointment request right now. Your details are preserved below â€” please try again or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (bookingRef) {
    const whatsappConfirmUrl = buildWhatsAppBookingUrl(bookingRef);

    return (
      <div
        role="status"
        className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-10 shadow-lg shadow-emerald-950/5"
      >
        <div className="mb-6 flex items-center gap-3.5 text-emerald-900">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20">
            <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-playfair)] text-[26px] font-semibold text-emerald-950">
              Appointment request received
            </h2>
            <p className="text-[13px] text-emerald-800">
              Our clinic team will review your request and confirm your slot with{" "}
              {CLINIC_CONFIG.doctor.name} shortly.
            </p>
          </div>
        </div>

        {/* Appointment Summary Box */}
        <div className="mb-6 space-y-3 rounded-2xl border border-emerald-200/80 bg-white p-6 text-[14px] shadow-sm">
          <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-3">
            <span className="text-[13px] font-medium text-[var(--color-muted)]">
              Booking Reference
            </span>
            <span className="font-mono text-[16px] font-bold tracking-wider text-[var(--color-teal-dark)]">
              {bookingRef}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <span className="block text-[12px] uppercase tracking-wider text-[var(--color-muted)]">
                Consultation Service
              </span>
              <span className="font-semibold text-[var(--color-navy)]">
                {selectedServiceLabel}
              </span>
            </div>
            <div>
              <span className="block text-[12px] uppercase tracking-wider text-[var(--color-muted)]">
                Consultation Mode
              </span>
              <span className="font-semibold text-[var(--color-navy)]">
                {values.mode === "online"
                  ? "Online Video Call"
                  : "In-Clinic Visit (R.S. Puram)"}
              </span>
            </div>
            <div>
              <span className="block text-[12px] uppercase tracking-wider text-[var(--color-muted)]">
                Appointment Date
              </span>
              <span className="font-semibold text-[var(--color-navy)]">
                {values.preferredDate}
              </span>
            </div>
            <div>
              <span className="block text-[12px] uppercase tracking-wider text-[var(--color-muted)]">
                Time Slot
              </span>
              <span className="inline-block rounded-lg bg-[var(--color-clinical-blue)] px-2.5 py-0.5 font-bold text-[var(--color-teal-dark)]">
                {values.preferredTime}
              </span>
            </div>
          </div>
        </div>

        {/* Floating Toast Badge matching mockup */}
        <div className="mb-8 flex items-center gap-3.5 rounded-2xl border border-emerald-300/80 bg-white p-4 shadow-md shadow-emerald-900/5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-navy)]">
              Slot Reserved Successfully
            </p>
            <p className="text-[12px] text-[var(--color-muted)]">
              {values.preferredDate} &middot; {values.preferredTime}
              {values.reminderOptIn && " (WhatsApp reminder enabled)"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <PrimaryButton
            href={whatsappConfirmUrl}
            external
            size="lg"
            leftIcon={<WhatsAppIcon className="h-4 w-4 fill-current text-white" />}
          >
            Confirm on WhatsApp
          </PrimaryButton>
          <SecondaryButton
            type="button"
            size="lg"
            onClick={() => {
              setBookingRef(null);
              setValues({
                service: initialService,
                mode: initialMode,
                name: "",
                phone: "",
                email: "",
                preferredDate: initialDate,
                preferredTime: "",
                reminderOptIn: true,
                notes: "",
              });
            }}
          >
            Book Another Slot
          </SecondaryButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-4xl space-y-10"
    >
      {/* Step 1: Service Selection */}
      <fieldset className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8 shadow-sm">
        {/* Step header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-teal)] text-white text-[13px] font-bold shadow-sm shadow-[var(--color-teal)]/30">
            1
          </div>
          <div>
            <legend className="font-[family-name:var(--font-playfair)] text-[18px] font-semibold text-[var(--color-navy)]">
              Consultation Type & Mode
            </legend>
            <p className="text-[13px] text-[var(--color-muted)]">
              Choose the area you would like to consult Dr. Alfia for.
            </p>
          </div>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const isSelected = values.service === service.id;
            const Icon = service.icon;
            return (
              <label
                key={service.id}
                className={cn(
                  "relative flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 transition-all duration-200",
                  isSelected
                    ? "border-[var(--color-teal)] bg-gradient-to-br shadow-md shadow-[var(--color-teal)]/10 " + service.accent
                    : "border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] hover:border-[var(--color-teal)]/40 hover:shadow-sm"
                )}
              >
                <input
                  type="radio"
                  name="service"
                  value={service.id}
                  checked={isSelected}
                  onChange={() =>
                    setValues((prev) => ({
                      ...prev,
                      service: service.id,
                      mode: service.id === "online" ? "online" : prev.mode,
                    }))
                  }
                  className="sr-only"
                />
                {/* Selected check */}
                {isSelected && (
                  <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-teal)] text-white shadow">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                )}
                <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", service.iconBg, service.iconColor)}>
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-navy)]">
                    {service.title}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-[var(--color-muted)]">
                    {service.description}
                  </span>
                </div>
              </label>
            );
          })}
        </div>

        {/* Mode Selector */}
        <div className="mt-6 pt-6 border-t border-[var(--color-border-hairline)]">
          <p className="mb-3 font-[family-name:var(--font-manrope)] text-[13px] font-semibold uppercase tracking-widest text-[var(--color-muted)]">
            How would you like to visit?
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {MODES.map((mode) => {
              const isSelected = values.mode === mode.id;
              return (
                <label
                  key={mode.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-all duration-200",
                    isSelected
                      ? "border-[var(--color-teal)] bg-[var(--color-clinical-blue)]/20 shadow-md shadow-[var(--color-teal)]/10"
                      : "border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] hover:border-[var(--color-teal)]/40 hover:shadow-sm"
                  )}
                >
                  <input
                    type="radio"
                    name="mode"
                    value={mode.id}
                    checked={isSelected}
                    onChange={() =>
                      setValues((prev) => ({ ...prev, mode: mode.id }))
                    }
                    className="sr-only"
                  />
                  <div className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm transition-colors duration-200",
                    isSelected
                      ? "bg-[var(--color-teal)] text-white shadow-[var(--color-teal)]/30"
                      : "bg-white text-[var(--color-teal-dark)]"
                  )}>
                    <mode.icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <span className="block font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-navy)]">
                      {mode.label}
                    </span>
                    <span className="text-[12px] text-[var(--color-muted)]">
                      {mode.detail}
                    </span>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-teal)]" />
                  )}
                </label>
              );
            })}
          </div>
        </div>
      </fieldset>

      {/* Step 2: Date & Slot Booking (Mockup inspired design) */}
      <section className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <p className="mb-1 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-teal-dark)]">
            Step 2 Â· Select Date &amp; Time Slot
          </p>
          <p className="text-[14px] text-[var(--color-muted)]">
            Choose your preferred consultation slot with Dr. Alfia.
          </p>
        </div>

        {/* Doctor Summary Card */}
        <DoctorCard mode={values.mode} />

        {/* Date Strip Picker */}
        <DateStripPicker
          days={upcomingDays}
          selectedDate={values.preferredDate}
          onSelectDate={handleDateChange}
        />

        {/* Available Time Slots Grid */}
        <TimeSlotGrid
          slots={availableSlots}
          selectedSlot={values.preferredTime}
          onSelectSlot={handleSlotChange}
          error={errors.preferredTime}
        />

        {/* Reminder Opt-In Toggle */}
        <ReminderToggle
          checked={values.reminderOptIn}
          onChange={(checked) =>
            setValues((prev) => ({ ...prev, reminderOptIn: checked }))
          }
        />
      </section>

      {/* Step 3: Patient Details */}
      <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8 shadow-sm">
        <p className="mb-1 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-teal-dark)]">
          Step 3 Â· Patient Details
        </p>
        <p className="mb-6 text-[14px] text-[var(--color-muted)]">
          Provide your contact details so our reception can confirm your slot.
        </p>

        {submitError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-900"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
            />
            <div>
              <p>{submitError}</p>
              <div className="mt-2 flex flex-wrap gap-4">
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  className="inline-block font-semibold underline underline-offset-2"
                >
                  Call {CLINIC_CONFIG.contact.phoneDisplay}
                </a>
                <a
                  href={CLINIC_CONFIG.getWhatsAppUrl(
                    `Hello NAS Clinic, I would like to book ${selectedServiceLabel} (${values.mode}) on ${values.preferredDate} at ${values.preferredTime || "an available slot"}. Name: ${values.name.trim()}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-semibold underline underline-offset-2"
                >
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              id="booking-name"
              label="Patient Full Name"
              required
              placeholder="Your full name"
              value={values.name}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, name: e.target.value }))
              }
              error={errors.name}
            />
            <FormField
              id="booking-phone"
              label="Phone / WhatsApp Number"
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, phone: e.target.value }))
              }
              error={errors.phone}
            />
          </div>

          <FormField
            id="booking-email"
            label="Email Address"
            type="email"
            required
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, email: e.target.value }))
            }
            error={errors.email}
          />

          <FormField
            id="booking-notes"
            as="textarea"
            label="Primary Concern or Medical History (Optional)"
            rows={3}
            placeholder="Briefly describe your symptoms or specific goals for this consultation..."
            value={values.notes}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, notes: e.target.value }))
            }
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border-hairline)] pt-6">
          <div className="flex items-center gap-2 text-[13px] text-[var(--color-muted)]">
            <Sparkles className="h-4 w-4 text-[var(--color-teal)]" />
            <span>
              {values.preferredDate && values.preferredTime ? (
                <span>
                  Booking for:{" "}
                  <strong className="text-[var(--color-navy)]">
                    {values.preferredDate} at {values.preferredTime}
                  </strong>
                </span>
              ) : (
                "Please select your date & slot above."
              )}
            </span>
          </div>

          <PrimaryButton
            type="submit"
            size="lg"
            disabled={isSubmitting}
            rightIcon={<CalendarCheck aria-hidden="true" className="h-4 w-4" />}
          >
            {isSubmitting ? "Confirming..." : "Confirm Booking"}
          </PrimaryButton>
        </div>
      </div>
    </form>
  );
}
