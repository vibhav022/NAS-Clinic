"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { PrimaryButton } from "@/components/ui/Button";
import { FormField, SelectField } from "@/components/ui/FormField";
import { CLINIC_CONFIG } from "@/config/clinic";
import { ApiError, submitEnquiry } from "@/services";

const SUBJECT_OPTIONS = [
  { value: "general", label: "General Enquiry" },
  { value: "homoeopathy", label: "Classical Homoeopathy" },
  { value: "aesthetics", label: "Skin & Aesthetics" },
  { value: "hair", label: "Hair & Scalp Care" },
  { value: "wellness", label: "Women's Wellness" },
  { value: "al-beauty", label: "AL Beauty Products" },
];

interface FormValues {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

function normalisePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function validate(data: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    const phoneDigits = normalisePhoneDigits(data.phone);
    if (phoneDigits.length !== 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    const emailTrimmed = data.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!data.subject) {
      nextErrors.subject = "Please select a subject.";
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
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
      await submitEnquiry({
        name: values.name.trim(),
        phone: normalisePhoneDigits(values.phone),
        email: values.email.trim().toLowerCase(),
        subject: values.subject,
        message: values.message.trim(),
      });
      setSubmitted(true);
      setValues(INITIAL_VALUES);
    } catch (error) {
      setSubmitError(
        error instanceof ApiError
          ? error.message
          : "Unable to send your enquiry right now. Please try WhatsApp instead."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-emerald-950"
      >
        <div className="mb-3 flex items-center gap-3">
          <CheckCircle2
            aria-hidden="true"
            className="h-6 w-6 shrink-0 text-emerald-700"
          />
          <h3 className="font-[family-name:var(--font-playfair)] text-[24px] font-normal">
            Enquiry Received
          </h3>
        </div>
        <p className="mb-6 text-[15px] leading-relaxed text-emerald-900">
          Thank you! We&apos;ll be in touch within 24 hours. For urgent queries,
          you may also reach us directly via WhatsApp or phone.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="font-[family-name:var(--font-manrope)] text-[13px] font-semibold uppercase tracking-wider text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-6 sm:p-8"
    >
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-900"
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
                  `Hello NAS Clinic, I would like to enquire: ${values.message.trim()}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-semibold underline underline-offset-2"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <FormField
        id="contact-name"
        label="Full Name"
        required
        placeholder="Your full name"
        value={values.name}
        onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
        error={errors.name}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="contact-phone"
          label="Phone Number"
          type="tel"
          required
          placeholder="+91 98765 43210"
          value={values.phone}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, phone: e.target.value }))
          }
          error={errors.phone}
        />

        <FormField
          id="contact-email"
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
      </div>

      <SelectField
        id="contact-subject"
        label="Subject"
        required
        options={SUBJECT_OPTIONS}
        value={values.subject}
        onChange={(subject) => setValues((prev) => ({ ...prev, subject }))}
        error={errors.subject}
      />

      <FormField
        id="contact-message"
        as="textarea"
        label="Message"
        required
        rows={4}
        placeholder="Tell us briefly about your concern or question..."
        value={values.message}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, message: e.target.value }))
        }
        error={errors.message}
      />

      <PrimaryButton
        type="submit"
        size="lg"
        disabled={isSubmitting}
        rightIcon={<Send aria-hidden="true" className="h-4 w-4" />}
        className="w-full sm:w-auto"
      >
        {isSubmitting ? "Sending..." : "Send Enquiry"}
      </PrimaryButton>
    </form>
  );
}
