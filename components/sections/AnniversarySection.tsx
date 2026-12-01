import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { ExpandablePoster } from "@/components/sections/ExpandablePoster";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { THEME_CONFIG } from "@/config/theme";

export function AnniversarySection() {
  return (
    <section
      aria-labelledby="anniversary-heading"
      className="w-full bg-[var(--color-surface-ivory)] py-12 md:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          {/* Left Copy Column (stacked above poster on mobile) */}
          <div className="md:col-span-7">
            <AnimatedReveal>
              <SectionLabel className="mb-3">Clinic Milestone</SectionLabel>
              <EditorialHeading
                as="h2"
                id="anniversary-heading"
                className="mb-4 text-[var(--color-navy-deep)]"
              >
                Celebrating Our 2nd Anniversary
              </EditorialHeading>
              <p className="max-w-xl text-[16px] leading-[1.7] text-[var(--color-muted)] sm:text-[17px]">
                Thank you to everyone who has been part of the NAS Clinic
                journey. We&rsquo;re grateful for your trust and support.
              </p>
            </AnimatedReveal>
          </div>

          {/* Right Poster Column (~320px wide on desktop, centered on mobile) */}
          <div className="flex justify-center md:col-span-5 md:justify-end">
            <AnimatedReveal
              delay={THEME_CONFIG.motion.staggerDelay}
              className="w-full max-w-[320px]"
            >
              <ExpandablePoster
                src="/images/clinic-2nd-anniversary.jpg"
                alt="NAS Homoeopathy & Aesthetic Clinic 2nd Anniversary Celebration — September 17"
                width={724}
                height={1024}
                caption="Tap to view full-size poster"
              />
            </AnimatedReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
