import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";

const WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello NAS Clinic, I have a question about your treatments."
);

export function AppointmentCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="w-full bg-[var(--color-surface-ivory)] px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[2rem] bg-[var(--color-navy)] py-16 sm:rounded-[3rem] sm:py-20">
        {/* Subtle radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(15,143,141,0.18),transparent)]"
        />

        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedReveal>
              <span className="mb-5 block font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-clinical-blue)]">
                Begin Your Wellness Journey
              </span>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <h2
                id="cta-heading"
                className="mb-10 font-[family-name:var(--font-playfair)] text-[32px] font-normal leading-tight tracking-tight text-white sm:text-[40px] lg:text-[50px]"
              >
                Your Journey to{" "}
                <span className="italic font-normal text-[var(--color-clinical-blue)]">
                  Personalised Care
                </span>{" "}
                Starts Here.
              </h2>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <PrimaryButton
                  href="/book-appointment"
                  size="lg"
                >
                  Book Your Consultation
                </PrimaryButton>

                <SecondaryButton
                  href={WHATSAPP_URL}
                  external
                  size="lg"
                  leftIcon={
                    <WhatsAppIcon aria-hidden="true" gradient className="h-5 w-5" />
                  }
                  className="border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  WhatsApp Us
                </SecondaryButton>
              </div>
            </AnimatedReveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
