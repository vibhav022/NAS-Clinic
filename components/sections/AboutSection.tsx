import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { THEME_CONFIG } from "@/config/theme";

const STATS = [
  { value: "100%", label: "Individualised Diagnosis" },
  { value: "Dual", label: "Homoeopathic & Derm Care" },
  { value: "0%", label: "Artificial Shortcuts" },
];

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="w-full bg-[var(--color-surface-low)] py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Text Column */}
          <div className="flex flex-col items-start lg:col-span-7 lg:pr-10">
            <AnimatedReveal>
              <SectionLabel className="mb-4">The NAS Philosophy</SectionLabel>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <EditorialHeading as="h2" id="about-heading" className="mb-6">
                Where Science Meets{" "}
                <span className="italic font-normal">Personalised Care.</span>
              </EditorialHeading>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
              <div className="mb-8 space-y-4 text-[17px] leading-relaxed text-[var(--color-muted)]">
                <p>
                  At NAS Homoeopathy &amp; Aesthetic Clinic, we believe beauty
                  and health are not surface-level occurrences — they are the
                  outward manifestation of internal equilibrium.
                </p>
                <p>
                  True restoration begins by examining the constitutional root
                  cause through time-honored classical homoeopathy, while
                  delivering contemporary clinical aesthetic therapies that
                  preserve and elevate the skin&apos;s innate cellular vitality.
                </p>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3}>
              <div className="mb-8 grid w-full grid-cols-3 gap-5">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[var(--color-border-hairline)] bg-white p-5"
                  >
                    <span className="block font-[family-name:var(--font-playfair)] text-[26px] font-normal text-[var(--color-teal-dark)]">
                      {stat.value}
                    </span>
                    <p className="mt-1 font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-[0.05em] text-[var(--color-muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 4}>
              <TextLink href="/about">Discover Our Story</TextLink>
            </AnimatedReveal>
          </div>

          {/* Image & Quote Column */}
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
  );
}
