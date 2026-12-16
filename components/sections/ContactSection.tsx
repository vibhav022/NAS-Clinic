import { Mail, MapPin, Phone } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { ClinicStatusBadge } from "@/components/ui/ClinicStatusBadge";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    label: "Address",
    value: CLINIC_CONFIG.location.fullAddress,
    href: CLINIC_CONFIG.location.mapDirectionsUrl,
  },
  {
    icon: Phone,
    label: "Phone & WhatsApp",
    value: CLINIC_CONFIG.contact.phoneDisplay,
    href: CLINIC_CONFIG.contact.phoneHref,
  },
  {
    icon: Mail,
    label: "Email & Social",
    value: `${CLINIC_CONFIG.contact.email} · ${CLINIC_CONFIG.contact.instagramHandle}`,
    href: CLINIC_CONFIG.contact.emailHref,
  },
];

export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="w-full bg-[var(--color-surface-ivory)] py-10 md:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-6 md:gap-12 lg:grid-cols-12">
          {/* Contact Info Card */}
          <AnimatedReveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-hairline)] bg-white p-5 shadow-sm md:p-8 lg:p-10">
              <div>
                <SectionLabel className="mb-2 md:mb-3">Find Us</SectionLabel>
                <EditorialHeading as="h2" id="contact-heading" className="mb-5 md:mb-7">
                  Visit{" "}
                  <span className="italic font-normal">NAS Clinic.</span>
                </EditorialHeading>

                <div className="space-y-4 md:space-y-6">
                  {CONTACT_ITEMS.map((item) => (
                    <div key={item.label} className="flex items-start gap-3.5 md:gap-4">
                      <item.icon
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-navy)]">
                          {item.label}
                        </h3>
                        <a
                          href={item.href}
                          target={item.label === "Address" ? "_blank" : undefined}
                          rel={item.label === "Address" ? "noopener noreferrer" : undefined}
                          className="mt-0.5 block break-words text-[13.5px] leading-relaxed text-[var(--color-muted)] transition-colors hover:text-[var(--color-teal-dark)] md:text-[14px]"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  ))}

                  {/* Hours */}
                  <div className="space-y-3 rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-4 text-[13px]">
                    <ClinicStatusBadge variant="light" className="border-0 bg-white/80 p-2.5" />
                    <p className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-teal-dark)]">
                      Clinic Consultation Hours
                    </p>
                    <p className="mt-2 text-[var(--color-navy)] font-medium">
                      {CLINIC_CONFIG.hours.weekdaysDisplay}
                    </p>
                    <p className="text-[var(--color-navy)] font-medium">
                      {CLINIC_CONFIG.hours.sundayDisplay}
                    </p>
                    <p className="mt-1.5 text-[12px] italic text-[var(--color-muted)]">
                      {CLINIC_CONFIG.hours.note}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[var(--color-border-hairline)] pt-5 sm:flex-row sm:flex-wrap md:mt-8 md:pt-7">
                <PrimaryButton
                  href="/book-appointment"
                  size="md"
                  className="min-h-[44px] w-full justify-between sm:w-auto"
                >
                  Book a Consultation
                </PrimaryButton>
                <SecondaryButton
                  href={CLINIC_CONFIG.location.mapDirectionsUrl}
                  external
                  size="md"
                  className="min-h-[44px] w-full justify-center sm:w-auto"
                >
                  Get Directions
                </SecondaryButton>
              </div>
            </div>
          </AnimatedReveal>

          {/* Live Google Map */}
          <AnimatedReveal
            delay={THEME_CONFIG.motion.staggerDelay}
            className="lg:col-span-7"
          >
            <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-container)] shadow-sm md:min-h-[420px] lg:h-full">
              <iframe
                title="NAS Homoeopathy & Aesthetic Clinic Location Map"
                src={CLINIC_CONFIG.location.mapEmbedUrl}
                className="h-full min-h-[300px] w-full border-0 md:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              {/* Map Location Badge */}
              <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-[var(--color-border-hairline)] bg-white/95 p-4 shadow-[var(--shadow-whisper)] backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-teal)] text-white">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-manrope)] text-[13px] font-bold text-[var(--color-navy)]">
                      NAS Clinic, R.S. Puram
                    </p>
                    <p className="text-[12px] text-[var(--color-muted)]">
                      {CLINIC_CONFIG.location.shortAddress} · {CLINIC_CONFIG.location.consultationModes}
                    </p>
                  </div>
                </div>
                <a
                  href={CLINIC_CONFIG.location.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto hidden font-[family-name:var(--font-manrope)] text-[12px] font-bold text-[var(--color-teal-dark)] hover:underline sm:inline"
                >
                  View Map →
                </a>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
