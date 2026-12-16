import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Sparkles, Stethoscope } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Dr. Alfia N, BHMS, PGDCC, C.Derm.",
  description:
    "Meet Dr. Alfia N — Homoeopathy Physician & Aesthetic Cosmetologist at NAS Homoeopathy & Aesthetic Clinic in R.S. Puram, Coimbatore.",
  path: "/doctor",
  image: "/images/dr-alfia-portrait.webp",
  imageAlt: "Dr. Alfia N, Homoeopathy Physician and Aesthetic Cosmetologist at NAS Clinic, Coimbatore.",
});

const CREDENTIALS = [
  {
    code: "BHMS",
    label: "Bachelor of Homoeopathic Medicine and Surgery",
  },
  {
    code: "PGDCC",
    label: "Post Graduate Diploma in Clinical Cosmetology",
  },
  {
    code: "C.Derm.",
    label: "Certificate in Skin & Aesthetics",
  },
];

const SPECIALTIES = [
  {
    icon: Stethoscope,
    title: "Constitutional Homoeopathy",
    description:
      "Uncovering subtle metabolic, hormonal, and immune roots of chronic skin, scalp, and systemic symptoms.",
  },
  {
    icon: Sparkles,
    title: "Advanced Clinical Cosmetology",
    description:
      "Evidence-based, non-invasive aesthetic protocols designed for skin barrier integrity and minimal downtime.",
  },
];

export default function DoctorPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Meet Dr. Alfia" }]} />
        <PageHero
          variant="beige"
          label="Meet Your Doctor"
          title={
            <>
              {CLINIC_CONFIG.doctor.name} — Care That Begins With{" "}
              <span className="italic font-normal">Understanding.</span>
            </>
          }
          subtitle={`${CLINIC_CONFIG.doctor.credentials} · Founder – NAS Homoeopathy & Aesthetic Clinic, NAS Women's Wellness and AlBeauty Skincare`}
          actions={
            <>
              <PrimaryButton href="/book-appointment" size="md">
                Book a Consultation
              </PrimaryButton>
              <SecondaryButton
                href={CLINIC_CONFIG.getWhatsAppUrl(
                  "Hello, I would like to book a consultation with Dr. Alfia at NAS Clinic."
                )}
                external
                size="md"
              >
                WhatsApp Clinic
              </SecondaryButton>
            </>
          }
        />
      </div>

      {/* Main Profile Section */}
      <section className="w-full bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <AnimatedReveal yOffset={22}>
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-gradient-to-b from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/40">
                  <Image
                    src="/images/dr-alfia-portrait.webp"
                    alt="Dr. Alfia N, Homoeopathy Physician and Aesthetic Cosmetologist at NAS Clinic, Coimbatore."
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
              </AnimatedReveal>
            </div>

            {/* Bio & Credentials Column */}
            <div className="lg:col-span-7">
              <AnimatedReveal>
                <SectionLabel className="mb-3">Clinical Philosophy</SectionLabel>
              </AnimatedReveal>

              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
                <EditorialHeading as="h2" className="mb-6">
                  Dual Mastery in{" "}
                  <span className="italic font-normal">
                    Internal Healing &amp; Aesthetics.
                  </span>
                </EditorialHeading>
              </AnimatedReveal>

              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
                <div className="mb-8 space-y-4 text-[17px] leading-relaxed text-[var(--color-muted)]">
                  <p>
                    Dr. Alfia is a homoeopathy physician and aesthetic
                    cosmetologist with a special interest in skin, hair and
                    women&apos;s wellness.
                  </p>
                  <p>
                    Her approach focuses on understanding each patient&apos;s
                    individual concerns, lifestyle and health history to provide
                    personalised consultations, appropriate aesthetic care and
                    practical wellness guidance.
                  </p>
                  <p>
                    Through NAS Clinic and NAS Women&apos;s Wellness, she aims to
                    make professional, personalised care accessible through both
                    in-clinic and online consultations.
                  </p>
                </div>
              </AnimatedReveal>

              {/* Credentials Badges */}
              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3}>
                <h3 className="mb-4 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-teal-dark)]">
                  Qualifications
                </h3>
                <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {CREDENTIALS.map((cred) => (
                    <div
                      key={cred.code}
                      className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-4"
                    >
                      <div className="mb-1 flex items-center gap-2">
                        <CheckCircle2
                          aria-hidden="true"
                          className="h-4 w-4 text-[var(--color-teal)]"
                        />
                        <span className="font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-navy)]">
                          {cred.code}
                        </span>
                      </div>
                      <p className="text-[12px] leading-snug text-[var(--color-muted)]">
                        {cred.label}
                      </p>
                    </div>
                  ))}
                </div>
              </AnimatedReveal>

              {/* Specialties Grid */}
              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 4}>
                <h3 className="mb-4 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-teal-dark)]">
                  Areas of Focus
                </h3>
                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {SPECIALTIES.map((spec) => (
                    <div
                      key={spec.title}
                      className="flex items-start gap-3 rounded-xl border border-[var(--color-border-hairline)] bg-white p-5"
                    >
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                        <spec.icon aria-hidden="true" className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="block font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-navy)]">
                          {spec.title}
                        </span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-[var(--color-muted)]">
                          {spec.description}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedReveal>
            </div>
          </div>
        </Container>
      </section>

      <AppointmentCTA />
    </>
  );
}
