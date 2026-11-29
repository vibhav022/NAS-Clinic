import {
  Globe,
  HeartPulse,
  Sliders,
  Stethoscope,
} from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { THEME_CONFIG } from "@/config/theme";

const PILLARS = [
  {
    icon: Stethoscope,
    title: "Doctor-Led Care",
    description:
      "Every consultation, treatment diagnosis, and progress milestone is overseen directly by Dr. Alfia.",
    pillar: "Pillar 01",
  },
  {
    icon: Sliders,
    title: "Personalised Consultations",
    description:
      "No generic templates. Your protocol is derived from in-depth physical, biological, and lifestyle evaluations.",
    pillar: "Pillar 02",
  },
  {
    icon: HeartPulse,
    title: "Holistic Wellness Approach",
    description:
      "Harmonizing internal hormonal, gut, and immune health with gentle external dermatological refinement.",
    pillar: "Pillar 03",
  },
  {
    icon: Globe,
    title: "In-Clinic & Online",
    description:
      "Visit our serene Coimbatore sanctuary in R.S. Puram or consult securely via high-definition video from across the globe.",
    pillar: "Pillar 04",
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-heading"
      className="w-full bg-[var(--color-surface-ivory)] py-20"
    >
      <Container>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <SectionLabel className="mb-3">Our Distinctions</SectionLabel>
          <EditorialHeading as="h2" id="why-heading" className="mb-4">
            Why Choose{" "}
            <span className="italic font-normal">NAS Clinic.</span>
          </EditorialHeading>
          <p className="text-[16px] leading-relaxed text-[var(--color-muted)]">
            We combine medical accountability with the tranquility of private
            holistic care.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => (
            <AnimatedReveal key={pillar.pillar} delay={index * THEME_CONFIG.motion.staggerDelay}>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-[var(--color-surface-low)] p-8 transition-all duration-300 hover:bg-white hover:shadow-[var(--shadow-whisper)]">
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                    <pillar.icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mb-3 font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[var(--color-navy)]">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[var(--color-muted)]">
                    {pillar.description}
                  </p>
                </div>
                <span className="mt-8 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-outline)]">
                  {pillar.pillar}
                </span>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
