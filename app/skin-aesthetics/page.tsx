import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, CheckCircle2, Droplets, Sparkles } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ExpandablePoster } from "@/components/sections/ExpandablePoster";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { TREATMENTS_DATA } from "@/data/treatments";

export const metadata: Metadata = {
  title: "Skin & Aesthetic Treatments | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Clinical skin & aesthetics at NAS Clinic — HydraFacial packages, acne care, pigmentation and melasma care, chemical peels, skin rejuvenation, skin hydration, BB Bridal Glow Facial, and PMU services.",
};

const BOOK_SKIN_HREF = "/book-appointment?service=skin-aesthetics";

const PMU_WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hi NAS Clinic, I’d like to enquire about your PMU services and consultation availability."
);

const HYDRAFACIAL_PACKAGES = [
  { name: "Essential package", price: "₹1,500" },
  { name: "Premium package", price: "₹2,500" },
];

const SKIN_SERVICES = [
  {
    name: "Acne care",
    description:
      "Targeted clinical protocols to calm active breakouts, unclog congested pores, and support clearer skin.",
  },
  {
    name: "Pigmentation and melasma care",
    description:
      "Doctor-guided care addressing uneven skin tone, sun-induced dark patches, and stubborn melasma.",
  },
  {
    name: "Chemical peels",
    priceLabel: "Starts from ₹999",
    description:
      "Controlled clinical exfoliation tailored to your skin type to refine texture, dullness, and superficial marks.",
  },
  {
    name: "Skin rejuvenation",
    description:
      "Restorative aesthetic care designed to refresh tired, uneven skin and improve overall radiance.",
  },
  {
    name: "Skin hydration",
    description:
      "Barrier-supportive hydration protocols that replenish moisture for soft, supple, comfortable skin.",
  },
  {
    name: "BB Bridal Glow Facial",
    priceLabel: "₹2,500",
    description:
      "Illuminating pre-event facial designed for smooth, radiant-looking skin ahead of special occasions.",
  },
];

const PMU_SERVICES = [
  {
    name: "Microblading",
    description: "Hair-like strokes that define the brows.",
  },
  {
    name: "Lip Blush",
    description: "A soft tint that adds colour and definition to the lips.",
  },
  {
    name: "Natural Brow Correction",
    description: "Refinement of the brow shape and balance.",
  },
  {
    name: "Lip Tone Enhancement",
    description: "Subtle colour enhancement for a more even-looking lip tone.",
  },
];

export default function SkinAestheticsPage() {
  const treatment = TREATMENTS_DATA["skin-aesthetics"];
  const accordionItems = treatment.faqs.map((faq, index) => ({
    id: `skin-faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb
          items={[
            { label: "Treatments", href: "/homoeopathy" },
            { label: "Skin & Aesthetics" },
          ]}
        />
        <PageHero
          variant="beige"
          label="Aesthetics"
          title={
            <>
              Skin &amp;{" "}
              <span className="italic font-normal">Aesthetic Care.</span>
            </>
          }
          subtitle="Evidence-driven clinical skin treatments by Dr. Alfia — combining targeted procedures with barrier-safe homeopathic care."
          actions={
            <>
              <PrimaryButton
                href={BOOK_SKIN_HREF}
                size="md"
                leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="w-full justify-between sm:w-auto"
              >
                Book a Skin Consultation
              </PrimaryButton>
              <SecondaryButton
                href={CLINIC_CONFIG.getWhatsAppUrl(
                  "Hello NAS Clinic, I would like to enquire about Skin & Aesthetic treatments."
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
                className="w-full justify-center sm:w-auto"
              >
                Ask on WhatsApp
              </SecondaryButton>
            </>
          }
        />
      </div>

      {/* Featured Treatment: HydraFacial */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="mb-8 max-w-2xl">
            <SectionLabel className="mb-2.5">Featured Treatment</SectionLabel>
            <EditorialHeading as="h2">
              HydraFacial{" "}
              <span className="italic font-normal text-[var(--color-teal-dark)]">
                at NAS Clinic.
              </span>
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 rounded-3xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-ivory)] p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10">
            {/* Approved Photo + HydraFacial Packages Immediately Below */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/services/aesthetics.jpg"
                    alt="HydraFacial clinical treatment at NAS Clinic"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* HydraFacial Packages directly below the approved photo */}
              <div className="mt-4 rounded-2xl border border-[var(--color-teal)]/25 bg-white p-5 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-[var(--color-teal-dark)]">
                  <Droplets aria-hidden="true" className="h-4 w-4" />
                  <h3 className="font-[family-name:var(--font-manrope)] text-[13px] font-bold uppercase tracking-wider text-[var(--color-navy)]">
                    HydraFacial Packages
                  </h3>
                </div>
                <div className="divide-y divide-[var(--color-border-hairline)]">
                  {HYDRAFACIAL_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.name}
                      className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-[var(--color-navy-deep)]">
                        {pkg.name}
                      </span>
                      <span className="font-[family-name:var(--font-playfair)] text-[22px] font-semibold text-[var(--color-teal-dark)]">
                        {pkg.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Featured Treatment Details */}
            <div className="flex h-full flex-col justify-between lg:col-span-6">
              <div>
                <h3 className="mb-3 font-[family-name:var(--font-playfair)] text-[26px] font-normal text-[var(--color-navy-deep)] sm:text-[30px]">
                  HydraFacial
                </h3>
                <p className="mb-5 text-[16px] leading-relaxed text-[var(--color-muted)]">
                  A gentle, non-invasive multi-step facial treatment that cleanses,
                  exfoliates, clears congested pores, and infuses deep hydration
                  with minimal downtime.
                </p>

                <ul className="mb-7 space-y-2.5">
                  {treatment.benefits.slice(0, 4).map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[14.5px] text-[var(--color-charcoal)]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-teal)]"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <PrimaryButton
                  href={BOOK_SKIN_HREF}
                  size="lg"
                  leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                  className="w-full justify-between sm:w-auto"
                >
                  Book a Skin Consultation
                </PrimaryButton>
                <SecondaryButton
                  href={CLINIC_CONFIG.getWhatsAppUrl(
                    "Hello NAS Clinic, I would like to enquire about HydraFacial Packages."
                  )}
                  external
                  size="md"
                  className="w-full justify-center sm:w-auto"
                >
                  Enquire on WhatsApp
                </SecondaryButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Skin & Aesthetic Services Grid */}
      <section className="w-full bg-[var(--color-surface-ivory)] py-14 sm:py-20">
        <Container>
          <div className="mb-10 max-w-2xl sm:mb-12">
            <SectionLabel className="mb-2.5">All Skin Services</SectionLabel>
            <EditorialHeading as="h2">
              Clinical Care for{" "}
              <span className="italic font-normal">Every Skin Goal.</span>
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKIN_SERVICES.map((service, idx) => (
              <AnimatedReveal
                key={service.name}
                delay={THEME_CONFIG.motion.staggerDelay * (idx % 3)}
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-teal)]/35 hover:shadow-[0_12px_28px_rgba(8,38,66,0.08)]">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <Sparkles
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[var(--color-teal)]"
                      />
                    </div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium text-[var(--color-navy-deep)]">
                      {service.name}
                    </h3>
                    {service.priceLabel ? (
                      <p className="mt-1.5 font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[var(--color-teal-dark)]">
                        {service.priceLabel}
                      </p>
                    ) : null}
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--color-muted)]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--color-border-hairline)] pt-4">
                    <PrimaryButton
                      href={BOOK_SKIN_HREF}
                      size="md"
                      className="w-full justify-between"
                    >
                      Book a Skin Consultation
                    </PrimaryButton>
                  </div>
                </article>
              </AnimatedReveal>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[var(--color-border-hairline)] bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel className="mb-2">Doctor-Guided Skin Care</SectionLabel>
              <h3 className="mb-3 font-[family-name:var(--font-playfair)] text-[24px] font-normal text-[var(--color-navy-deep)]">
                Acne, Pigmentation &amp; Melasma Solutions
              </h3>
              <p className="mb-5 text-[15px] leading-relaxed text-[var(--color-muted)]">
                Every protocol is personalised after a clinical assessment of
                your skin type, sensitivity, and pigmentation depth — pairing
                in-clinic therapies with gentle home care.
              </p>
              <PrimaryButton
                href={BOOK_SKIN_HREF}
                size="md"
                leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="w-full justify-between sm:w-auto"
              >
                Book a Skin Consultation
              </PrimaryButton>
            </div>
            <div className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-none">
              <ExpandablePoster
                src="/images/skin/skin-treatment-solutions-poster.jpg"
                alt="Skin Treatment Solutions — Acne, Pigmentation and Melasma Care at NAS Clinic"
                width={724}
                height={1024}
                caption="Tap to view Skin Treatment Solutions"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 1. CHEMICAL PEELS (with tappable educational poster) */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Copy + Booking Button */}
            <div className="lg:col-span-7">
              <SectionLabel className="mb-2.5">Skin Renewal</SectionLabel>
              <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <EditorialHeading as="h2">Chemical Peels</EditorialHeading>
                <span className="inline-flex items-center rounded-full bg-[var(--color-clinical-blue)]/70 px-3.5 py-1 font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-teal-dark)]">
                  Starts from ₹999
                </span>
              </div>

              <p className="mb-6 max-w-xl text-[16px] leading-relaxed text-[var(--color-muted)]">
                A skin consultation helps the clinic assess your concerns and
                discuss which peel, if any, is suitable for you.
              </p>

              <PrimaryButton
                href={BOOK_SKIN_HREF}
                size="lg"
                leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="w-full justify-between sm:w-auto"
              >
                Book a Skin Consultation
              </PrimaryButton>
            </div>

            {/* Educational & Overview Posters (below copy & button on mobile, beside on desktop) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              <ExpandablePoster
                src="/images/skin/chemical-peels-guide.jpg"
                alt="Chemical Peel for Acne — Who Can Take It? Educational guide from NAS Clinic"
                width={724}
                height={1024}
                caption="Acne Peel Guide"
              />
              <ExpandablePoster
                src="/images/skin/chemical-peels-overview-poster.jpg"
                alt="Chemical Peels — The Science of Clear, Healthy Skin at NAS Clinic"
                width={724}
                height={1024}
                caption="Peels Overview"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. PMU SERVICES AVAILABLE (immediately below Chemical Peels) */}
      <section className="w-full bg-[var(--color-surface-ivory)] py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Heading, list & enquiry button (shown first on mobile) */}
            <div className="lg:col-span-7">
              <SectionLabel className="mb-2.5">
                Advanced Aesthetic Enhancements
              </SectionLabel>
              <EditorialHeading as="h2" className="mb-3">
                PMU Services{" "}
                <span className="italic font-normal text-[var(--color-teal-dark)]">
                  Available
                </span>
              </EditorialHeading>
              <p className="mb-7 max-w-xl text-[16px] leading-relaxed text-[var(--color-muted)]">
                Explore permanent makeup (PMU) options for brows and lips at NAS
                Clinic.
              </p>

              <ul className="mb-8 space-y-4">
                {PMU_SERVICES.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-start gap-3 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-sm"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
                    />
                    <div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-[18px] font-medium text-[var(--color-navy-deep)]">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-[14px] leading-relaxed text-[var(--color-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <PrimaryButton
                href={PMU_WHATSAPP_URL}
                external
                size="lg"
                leftIcon={
                  <WhatsAppIcon
                    aria-hidden="true"
                    gradient
                    className="h-5 w-5"
                  />
                }
                className="w-full justify-between sm:w-auto"
              >
                Enquire About PMU
              </PrimaryButton>
            </div>

            {/* Cropped Brow & Lip Close-Ups + PMU Enhancements Poster (below on mobile, beside on desktop) */}
            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 lg:col-span-5">
              <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-3xl border border-[var(--color-border-hairline)] bg-white p-2.5 shadow-sm">
                <Image
                  src="/images/skin/pmu-brow-lip-closeup.jpg"
                  alt="Close-up brow and lip PMU aesthetic enhancements at NAS Clinic"
                  width={286}
                  height={727}
                  className="h-auto w-full rounded-2xl object-contain"
                />
              </div>
              <div className="mx-auto w-full max-w-[300px] sm:max-w-none">
                <ExpandablePoster
                  src="/images/skin/pmu-enhancements-poster.jpg"
                  alt="NAS Clinic Permanent Makeup (PMU) Services — Brows and Lips"
                  width={724}
                  height={1024}
                  caption="PMU Guide"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Conditions & FAQs */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel className="mb-3">Conditions Treated</SectionLabel>
              <EditorialHeading as="h2" className="mb-5">
                Common{" "}
                <span className="italic font-normal">Questions.</span>
              </EditorialHeading>
              <ul className="space-y-2.5 rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-6">
                {treatment.conditions.map((condition) => (
                  <li
                    key={condition}
                    className="flex items-start gap-2.5 text-[14px] text-[var(--color-charcoal)]"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-teal)]"
                    />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <Accordion items={accordionItems} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
