import { CheckCircle2 } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import type { TREATMENTS_DATA } from "@/data/treatments";

type TreatmentEntry = (typeof TREATMENTS_DATA)[string];

interface TreatmentPageTemplateProps {
  treatment: TreatmentEntry;
  showAppointmentCTA?: boolean;
}

export function TreatmentPageTemplate({
  treatment,
  showAppointmentCTA = true,
}: TreatmentPageTemplateProps) {
  const accordionItems = treatment.faqs.map((faq, index) => ({
    id: `${treatment.slug}-faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb
          items={[
            { label: "Treatments", href: "/homoeopathy" },
            { label: treatment.title },
          ]}
        />
        <PageHero
          variant="beige"
          label={treatment.category}
          title={treatment.title}
          subtitle={treatment.description}
          actions={
            <>
              <PrimaryButton href="/book-appointment" size="md">
                Book Your Consultation
              </PrimaryButton>
              <SecondaryButton
                href={CLINIC_CONFIG.getWhatsAppUrl(
                  `Hello NAS Clinic, I would like to enquire about ${treatment.title}.`
                )}
                external
                size="md"
                leftIcon={
                  <WhatsAppIcon
                    aria-hidden="true"
                    gradient
                    className="h-5 w-5 shrink-0"
                  />
                }
              >
                Ask on WhatsApp
              </SecondaryButton>
            </>
          }
        />
      </div>

      {/* Overview & Benefits */}
      <section className="w-full bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedReveal>
                <SectionLabel className="mb-3">Clinical Approach</SectionLabel>
              </AnimatedReveal>
              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
                <EditorialHeading as="h2" className="mb-6">
                  Personalised{" "}
                  <span className="italic font-normal">
                    {treatment.category} Care.
                  </span>
                </EditorialHeading>
              </AnimatedReveal>
              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
                <p className="mb-8 text-[17px] leading-relaxed text-[var(--color-muted)]">
                  {treatment.fullDescription}
                </p>
              </AnimatedReveal>

              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3}>
                <h3 className="mb-4 font-[family-name:var(--font-manrope)] text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--color-navy)]">
                  Key Benefits
                </h3>
                <ul className="space-y-3">
                  {treatment.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--color-charcoal)]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--color-teal)]"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedReveal>
            </div>

            {/* Conditions Treated Card */}
            <div className="lg:col-span-5">
              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
                <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-8">
                  <SectionLabel className="mb-3">
                    Conditions Addressed
                  </SectionLabel>
                  <h3 className="mb-5 font-[family-name:var(--font-playfair)] text-[24px] font-normal text-[var(--color-navy)]">
                    What We Treat
                  </h3>
                  <ul className="space-y-3">
                    {treatment.conditions.map((condition) => (
                      <li
                        key={condition}
                        className="flex items-start gap-2.5 border-b border-[var(--color-border-hairline)] pb-2.5 text-[14px] text-[var(--color-muted)] last:border-none last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal)]"
                        />
                        <span>{condition}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 3-Step Process */}
      <section className="w-full bg-[var(--color-surface-low)] py-20">
        <Container>
          <div className="mb-12 max-w-2xl">
            <AnimatedReveal>
              <SectionLabel className="mb-3">Your Care Journey</SectionLabel>
            </AnimatedReveal>
            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <EditorialHeading as="h2">
                How Your{" "}
                <span className="italic font-normal">Consultation Works.</span>
              </EditorialHeading>
            </AnimatedReveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {treatment.process.map((item, index) => (
              <AnimatedReveal
                key={item.step}
                delay={THEME_CONFIG.motion.staggerDelay * index}
              >
                <div className="flex h-full flex-col rounded-2xl border border-[var(--color-border-hairline)] bg-white p-8">
                  <span className="mb-4 font-[family-name:var(--font-playfair)] text-[32px] font-normal text-[var(--color-teal)]">
                    0{index + 1}
                  </span>
                  <h3 className="mb-3 font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[var(--color-navy)]">
                    {item.step}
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

      {/* FAQs */}
      <section className="w-full bg-white py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <AnimatedReveal>
                <SectionLabel className="mb-3">Common Questions</SectionLabel>
              </AnimatedReveal>
              <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
                <EditorialHeading as="h2">
                  Frequently Asked{" "}
                  <span className="italic font-normal">Questions.</span>
                </EditorialHeading>
              </AnimatedReveal>
            </div>
            <Accordion items={accordionItems} />
          </div>
        </Container>
      </section>

      {showAppointmentCTA ? <AppointmentCTA /> : null}
    </>
  );
}
