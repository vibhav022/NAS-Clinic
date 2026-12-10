import type { Metadata } from "next";
import { Calendar, PackageCheck, Video } from "lucide-react";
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
  title: "Online Consultation",
  description:
    "Book an online video consultation with Dr. Alfia N for personalised constitutional homoeopathy, skin & hair guidance, and women's wellness care.",
  path: "/online-consultation",
});

const STEPS = [
  {
    icon: Calendar,
    step: "01",
    title: "Book Your Online Slot",
    description:
      "Choose your area of concern and preferred date through our appointment request form or WhatsApp.",
  },
  {
    icon: Video,
    step: "02",
    title: "Confirm & Receive Video Link",
    description:
      "Staff will confirm your appointment and share your private video meeting link prior to your consultation.",
  },
  {
    icon: PackageCheck,
    step: "03",
    title: "Consultation & Remedy Care",
    description:
      "Connect one-on-one with Dr. Alfia for a detailed case evaluation, with prescribed homoeopathic remedies couriered to your address.",
  },
];

export default function OnlineConsultationPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Online Consultation" }]} />
        <PageHero
          variant="beige"
          label="Telehealth & Remote Care"
          title={
            <>
              Personalised Care,{" "}
              <span className="italic font-normal">Wherever You Are.</span>
            </>
          }
          subtitle="Experience Dr. Alfia's unhurried constitutional homoeopathy, thyroid & hormonal wellness, and aesthetic guidance from the comfort of home."
          actions={
            <>
              <PrimaryButton href="/book-appointment?mode=online" size="md">
                Book Online Consultation
              </PrimaryButton>
              <SecondaryButton
                href={CLINIC_CONFIG.getWhatsAppUrl(
                  "Hello NAS Clinic, I would like to book an online video consultation."
                )}
                external
                size="md"
              >
                Enquire on WhatsApp
              </SecondaryButton>
            </>
          }
        />
      </div>

      <section className="w-full bg-white py-20">
        <Container>
          <div className="mb-12 max-w-2xl">
            <AnimatedReveal>
              <SectionLabel className="mb-3">Simple 3-Step Process</SectionLabel>
            </AnimatedReveal>
            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <EditorialHeading as="h2">
                How Online{" "}
                <span className="italic font-normal">Consultations Work.</span>
              </EditorialHeading>
            </AnimatedReveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((item, idx) => (
              <AnimatedReveal
                key={item.title}
                delay={THEME_CONFIG.motion.staggerDelay * idx}
              >
                <div className="flex h-full flex-col rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-8">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                      <item.icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <span className="font-[family-name:var(--font-playfair)] text-[28px] text-[var(--color-teal)]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mb-3 font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[var(--color-navy)]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-clinical-blue)]/30 p-5 text-[14px] text-[var(--color-navy)]">
            <span className="font-semibold">Note:</span> Staff will share your
            video meeting link after appointment confirmation.
          </div>
        </Container>
      </section>

      <AppointmentCTA />
    </>
  );
}
