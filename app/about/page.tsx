import type { Metadata } from "next";
import { HeartHandshake, Microscope, ShieldCheck } from "lucide-react";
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

export const metadata: Metadata = {
  title: "About Us | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Discover the philosophy behind NAS Homoeopathy & Aesthetic Clinic in R.S. Puram, Coimbatore — where classical homoeopathy meets modern clinical aesthetics.",
};

const STATS = [
  { value: "100%", label: "Individualised Diagnosis" },
  { value: "Dual", label: "Homoeopathic & Derm Care" },
  { value: "0%", label: "Artificial Shortcuts" },
];

const VALUES = [
  {
    icon: Microscope,
    title: "Root-Cause Precision",
    description:
      "Every treatment begins with an unhurried constitutional and clinical evaluation rather than a one-size-fits-all protocol.",
  },
  {
    icon: ShieldCheck,
    title: "Clinical Integrity",
    description:
      "Evidence-informed dermatological and trichological protocols delivered with transparency, realistic expectations, and medical safety.",
  },
  {
    icon: HeartHandshake,
    title: "Unhurried Listening",
    description:
      "We honour the mind-body connection, giving patients the time and calm sanctuary required for lasting physiological healing.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "About Us" }]} />
        <PageHero
          variant="beige"
          label="About NAS Clinic"
          title={
            <>
              Where Science Meets{" "}
              <span className="italic font-normal">Personalised Care.</span>
            </>
          }
          subtitle="A calm, physician-led sanctuary in R.S. Puram, Coimbatore uniting classical constitutional homoeopathy with modern clinical aesthetics."
          actions={
            <>
              <PrimaryButton href="/book-appointment" size="md">
                Book Your Consultation
              </PrimaryButton>
              <SecondaryButton href="/doctor" size="md">
                Meet Dr. Alfia
              </SecondaryButton>
            </>
          }
        />
      </div>

      {/* Philosophy Section */}
      <section className="w-full bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 lg:pr-8">
              <AnimatedReveal>
                <SectionLabel className="mb-4">The NAS Philosophy</SectionLabel>
              </AnimatedReveal>

              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
                <EditorialHeading as="h2" className="mb-6">
                  Beauty and Health as{" "}
                  <span className="italic font-normal">
                    Internal Equilibrium.
                  </span>
                </EditorialHeading>
              </AnimatedReveal>

              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
                <div className="mb-8 space-y-4 text-[17px] leading-relaxed text-[var(--color-muted)]">
                  <p>
                    At {CLINIC_CONFIG.brand.name}, we believe skin, hair, and
                    systemic vitality are never isolated concerns — they are the
                    outward expression of internal balance.
                  </p>
                  <p>
                    True restoration begins by examining the constitutional root
                    cause through time-honoured classical homoeopathy, while
                    delivering contemporary clinical aesthetic therapies that
                    preserve and elevate the skin&apos;s innate cellular
                    vitality.
                  </p>
                  <p>
                    Whether you visit our sanctuary in{" "}
                    {CLINIC_CONFIG.location.shortAddress} or connect via online
                    video consultation, every care plan is authored directly by{" "}
                    {CLINIC_CONFIG.doctor.name}.
                  </p>
                </div>
              </AnimatedReveal>

              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-5"
                    >
                      <span className="block font-[family-name:var(--font-playfair)] text-[28px] font-normal text-[var(--color-teal-dark)]">
                        {stat.value}
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-[0.05em] text-[var(--color-muted)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </AnimatedReveal>
            </div>

            <div className="relative lg:col-span-5">
              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2} yOffset={22}>
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-container)]">
                  {/* Placeholder — replace with authentic clinic interior photo */}
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--color-clinical-blue)]/30 to-[var(--color-warm-beige)]">
                    <p className="p-8 text-center font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                      Clinic Interior Photo Placeholder
                    </p>
                  </div>
                </div>
              </AnimatedReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values Section */}
      <section className="w-full bg-[var(--color-surface-low)] py-20">
        <Container>
          <div className="mb-12 max-w-2xl">
            <AnimatedReveal>
              <SectionLabel className="mb-3">Our Pillars</SectionLabel>
            </AnimatedReveal>
            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <EditorialHeading as="h2">
                Guided by{" "}
                <span className="italic font-normal">
                  Mindful Clinical Standards.
                </span>
              </EditorialHeading>
            </AnimatedReveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((item, idx) => (
              <AnimatedReveal
                key={item.title}
                delay={THEME_CONFIG.motion.staggerDelay * idx}
              >
                <div className="flex h-full flex-col rounded-2xl border border-[var(--color-border-hairline)] bg-white p-8">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                    <item.icon aria-hidden="true" className="h-5 w-5" />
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
        </Container>
      </section>

      <AppointmentCTA />
    </>
  );
}
