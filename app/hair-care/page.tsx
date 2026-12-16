import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DynamicInfoGrid } from "@/components/sections/DynamicInfoGrid";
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
import {
  formatServicePrice,
  getPublishedServicesByDestination,
} from "@/lib/server/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Hair & Scalp Care in Coimbatore",
  description:
    "Explore personalised hair and scalp consultations at NAS Clinic, R.S. Puram, Coimbatore. Discuss your individual hair and scalp concerns with the clinic.",
  path: "/hair-care",
  image: "/images/services/hair-scalp.webp",
  imageAlt: "Hair and scalp consultation at NAS Clinic.",
});

const BOOK_SCALP_HREF = "/book-appointment?service=hair-care";

const HAIR_THERAPIES = [
  {
    number: "01",
    name: "OLT (Oxygen Laser Therapy)",
    image: "/images/hair/olt-therapy.jpg",
    imageAlt: "OLT (Oxygen Laser Therapy) helmet device at NAS Clinic",
    imageFit: "object-contain p-3 bg-white",
    description:
      "Targeted low-level laser and oxygen therapy designed to stimulate sluggish hair follicles, improve scalp microcirculation, and support stronger hair roots.",
  },
  {
    number: "02",
    name: "Hair Mesotherapy",
    image: "/images/hair/hair-mesotherapy.jpg",
    imageAlt: "Hair Mesotherapy scalp nourishment procedure at NAS Clinic",
    imageFit: "object-cover",
    description:
      "Micro-targeted delivery of follicle-nourishing nutrients into the scalp to address thinning hair, weak roots, and reduced hair density.",
  },
  {
    number: "03",
    name: "High Frequency Scalp Comb",
    image: "/images/hair/high-frequency-scalp-comb.jpg",
    imageAlt: "High Frequency Scalp Comb therapy at NAS Clinic",
    imageFit: "object-cover",
    description:
      "Gentle thermal high-frequency stimulation that invigorates the scalp, supports dandruff control, and enhances nutrient absorption.",
  },
];

async function HairServicesDynamicContent() {
  await connection();
  const items = await getPublishedServicesByDestination("hair-care");
  const serviceItems = items.filter((i) => i.entryType === "service");
  const infoItems = items.filter((i) => i.entryType === "info");

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {serviceItems.map((therapy, idx) => {
          const priceLabel = formatServicePrice(
            therapy.priceType,
            therapy.priceAmount
          );
          const isOlt = therapy.imageUrl === "/images/hair/olt-therapy.jpg";
          return (
            <AnimatedReveal
              key={therapy._id}
              delay={THEME_CONFIG.motion.staggerDelay * (idx % 3)}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-teal)]/35 hover:shadow-[0_12px_32px_rgba(8,38,66,0.08)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--color-border-hairline)] bg-white">
                  {therapy.imageUrl ? (
                    <Image
                      src={therapy.imageUrl}
                      alt={therapy.imageAlt || therapy.title}
                      fill
                      unoptimized={therapy.imageUrl.startsWith("/api/")}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={
                        isOlt ? "object-contain p-3 bg-white" : "object-cover"
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[var(--color-surface-ivory)]">
                      <span className="font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                        Hair &amp; Scalp Care
                      </span>
                    </div>
                  )}
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[var(--color-navy)] px-3 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold tracking-wider text-white">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="mb-1.5 font-[family-name:var(--font-playfair)] text-[21px] font-medium leading-snug text-[var(--color-navy-deep)]">
                      {therapy.title}
                    </h3>
                    {priceLabel && (
                      <p className="mb-2 font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-teal-dark)]">
                        {priceLabel}
                      </p>
                    )}
                    <p className="text-[14.5px] leading-relaxed text-[var(--color-muted)]">
                      {therapy.shortDescription}
                    </p>
                  </div>
                </div>
              </article>
            </AnimatedReveal>
          );
        })}
      </div>

      <DynamicInfoGrid items={infoItems} />
    </>
  );
}

export default function HairCarePage() {
  const treatment = TREATMENTS_DATA["hair-care"];
  const accordionItems = treatment.faqs.map((faq, index) => ({
    id: `hair-care-faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb
          items={[
            { label: "Treatments", href: "/homoeopathy" },
            { label: "Hair & Scalp Care" },
          ]}
        />
        <PageHero
          variant="beige"
          label="Hair & Scalp"
          title={
            <>
              Personalised Hair &amp;{" "}
              <span className="italic font-normal">
                Scalp Care in Coimbatore
              </span>
            </>
          }
          subtitle="Doctor-guided scalp diagnostics paired with OLT (Oxygen Laser Therapy), Hair Mesotherapy, High Frequency Scalp Comb, and constitutional homoeopathy."
          actions={
            <>
              <PrimaryButton
                href={BOOK_SCALP_HREF}
                size="md"
                leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="w-full justify-between sm:w-auto"
              >
                Book a Scalp Assessment
              </PrimaryButton>
              <SecondaryButton
                href={CLINIC_CONFIG.getWhatsAppUrl(
                  "Hello NAS Clinic, I would like to enquire about Hair & Scalp Care treatments."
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

      {/* Three Treatment Cards */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="mb-10 max-w-2xl sm:mb-12">
            <SectionLabel className="mb-2.5">
              Our Advanced Hair Therapies
            </SectionLabel>
            <EditorialHeading as="h2">
              Targeted Therapies for{" "}
              <span className="italic font-normal">Stronger Roots.</span>
            </EditorialHeading>
          </div>

          <Suspense
            fallback={
              <div className="h-64 animate-pulse rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)]" />
            }
          >
            <HairServicesDynamicContent />
          </Suspense>
        </Container>
      </section>

      {/* Portrait Poster & Overview Below Treatment Cards */}
      <section className="w-full bg-[var(--color-surface-ivory)] py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Full Portrait Poster */}
            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white p-3 shadow-sm">
                <Image
                  src="/images/hair/hair-treatments-poster.jpg"
                  alt="NAS Clinic Hair Treatments — OLT (Oxygen Laser Therapy), Hair Mesotherapy, High Frequency Scalp Comb"
                  width={900}
                  height={1350}
                  className="h-auto w-full rounded-xl object-contain"
                />
              </div>
            </div>

            {/* Readable Website Text & Assessment CTA */}
            <div className="lg:col-span-7">
              <SectionLabel className="mb-2.5">
                Doctor-Guided Approach
              </SectionLabel>
              <EditorialHeading as="h2" className="mb-4">
                Healthy Scalp.{" "}
                <span className="italic font-normal text-[var(--color-teal-dark)]">
                  Stronger Hair Growth.
                </span>
              </EditorialHeading>
              <p className="mb-6 text-[16px] leading-relaxed text-[var(--color-muted)]">
                {treatment.fullDescription}
              </p>

              <div className="mb-6 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-6">
                <div className="mb-3 flex items-center gap-2 text-[var(--color-teal-dark)]">
                  <Sparkles aria-hidden="true" className="h-4 w-4" />
                  <h3 className="font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-wider text-[var(--color-navy)]">
                    Available Hair Therapies
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {HAIR_THERAPIES.map((t) => (
                    <li
                      key={t.name}
                      className="flex items-center gap-2.5 text-[15px] font-semibold text-[var(--color-navy-deep)]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[var(--color-teal)]"
                      />
                      <span>{t.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <PrimaryButton
                href={BOOK_SCALP_HREF}
                size="lg"
                leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="w-full justify-between sm:w-auto"
              >
                Book a Scalp Assessment
              </PrimaryButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Conditions & FAQs */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel className="mb-3">Conditions Addressed</SectionLabel>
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

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-border-hairline)] pt-6 text-[13.5px] font-medium text-[var(--color-navy)]">
            <span className="text-[var(--color-muted)]">Explore more:</span>
            <Link href="/doctor" className="text-[var(--color-teal-dark)] hover:underline">
              Meet Dr. Alfia N
            </Link>
            <Link href="/homoeopathy" className="text-[var(--color-teal-dark)] hover:underline">
              Personalised Homoeopathy
            </Link>
            <Link href="/hair-care" className="text-[var(--color-teal-dark)] hover:underline">
              Hair &amp; Scalp Care
            </Link>
            <Link href="/contact" className="text-[var(--color-teal-dark)] hover:underline">
              Clinic Location &amp; Contact
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
