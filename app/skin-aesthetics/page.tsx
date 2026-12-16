import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  Calendar,
  CheckCircle2,
  Droplets,
  Flower2,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DynamicInfoGrid } from "@/components/sections/DynamicInfoGrid";
import { ExpandablePoster } from "@/components/sections/ExpandablePoster";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { TREATMENTS_DATA } from "@/data/treatments";
import {
  formatServicePrice,
  getPublishedServicesByDestination,
} from "@/lib/server/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Skin & Aesthetic Treatments in Coimbatore",
  description:
    "Explore personalised skin and aesthetic treatments at NAS Clinic, including HydraFacial, pigmentation care and skincare consultations in R.S. Puram, Coimbatore.",
  path: "/skin-aesthetics",
  image: "/images/services/aesthetics.webp",
  imageAlt: "HydraFacial treatment information at NAS Clinic, Coimbatore.",
});

const BOOK_SKIN_HREF = "/book-appointment?service=skin-aesthetics";
const MOBILE_CONTAINER_CLASS = "max-sm:px-4 sm:max-lg:px-5";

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

const HYDRAFACIAL_PACKAGES = [
  { name: "Essential package", price: "₹1,500" },
  { name: "Premium package", price: "₹2,500" },
];

function resolveServiceIcon(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("acne")) return ShieldCheck;
  if (lower.includes("pigmentation") || lower.includes("melasma")) return Layers;
  if (lower.includes("hydration")) return Droplets;
  if (lower.includes("bridal") || lower.includes("glow")) return Flower2;
  return Sparkles;
}

async function SkinServicesDynamicContent() {
  await connection();
  const items = await getPublishedServicesByDestination("skin-aesthetics");
  const serviceItems = items.filter((i) => i.entryType === "service");
  const infoItems = items.filter((i) => i.entryType === "info");

  const chemicalPeelItem = serviceItems.find(
    (i) => i._id === "seed-skin-chemical-peels" || i.slug === "chemical-peels"
  );
  const serviceRows = serviceItems.filter((i) => i._id !== chemicalPeelItem?._id);
  const peelPrice = chemicalPeelItem
    ? formatServicePrice(chemicalPeelItem.priceType, chemicalPeelItem.priceAmount)
    : null;

  return (
    <>
      <div
        className={
          chemicalPeelItem
            ? "grid grid-cols-1 gap-6 lg:grid-cols-[44fr_56fr] lg:items-stretch"
            : "grid grid-cols-1 gap-6"
        }
      >
        {chemicalPeelItem && (
          <article className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-[#E3EAE1] shadow-sm">
            <div className="w-full overflow-hidden bg-white">
              <Image
                src={
                  chemicalPeelItem.imageUrl ||
                  "/images/skin/chemical-peels-card.jpg"
                }
                alt={
                  chemicalPeelItem.imageAlt ||
                  "Illustration of a brush-applied chemical peel, with skin assessment, peel selection, and aftercare guidance."
                }
                width={1024}
                height={682}
                unoptimized={chemicalPeelItem.imageUrl.startsWith("/api/")}
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="block h-auto w-full"
              />
            </div>

            <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
              <h3 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium leading-snug text-[var(--color-navy-deep)] sm:text-[24px]">
                {chemicalPeelItem.title}
              </h3>
              {peelPrice && (
                <p className="mt-1 font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[var(--color-teal-dark)]">
                  {peelPrice}
                </p>
              )}
              <div className="mt-1.5">
                <ExpandablePoster
                  src="/images/skin/chemical-peels-guide.jpg"
                  alt="Chemical Peel for Acne — Who Can Take It? Educational guide from NAS Clinic"
                  width={724}
                  height={1024}
                  trigger="What to expect from a chemical peel"
                  triggerClassName="inline-flex cursor-pointer items-center font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-teal-dark)] underline decoration-[var(--color-teal)]/50 underline-offset-4 transition-colors hover:text-[var(--color-navy-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)]"
                />
              </div>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--color-charcoal)]/85">
                {chemicalPeelItem.shortDescription}
              </p>
            </div>
          </article>
        )}

        {serviceRows.length > 0 && (
          <div className="flex flex-col justify-between divide-y divide-[var(--color-border-hairline)] rounded-2xl border border-[var(--color-border-hairline)] bg-white shadow-sm">
            {serviceRows.map((service) => {
              const Icon = resolveServiceIcon(service.title);
              const priceLabel = formatServicePrice(
                service.priceType,
                service.priceAmount
              );
              return (
                <div
                  key={service._id}
                  className="flex items-start gap-3.5 px-4 py-3.5 sm:px-5 sm:py-4"
                >
                  <Icon
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-teal)]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                      <h3 className="font-[family-name:var(--font-playfair)] text-[18px] font-medium leading-snug text-[var(--color-navy-deep)] sm:text-[19px]">
                        {service.title}
                      </h3>
                      {priceLabel ? (
                        <span className="shrink-0 font-[family-name:var(--font-manrope)] text-[14.5px] font-bold text-[var(--color-teal-dark)]">
                          {priceLabel}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--color-muted)]">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <DynamicInfoGrid items={infoItems} />
    </>
  );
}

export default function SkinAestheticsPage() {
  const treatment = TREATMENTS_DATA["skin-aesthetics"];
  const accordionItems = treatment.faqs.map((faq, index) => ({
    id: `skin-faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <div className="overflow-x-clip max-lg:pb-16">
      <div className="bg-[var(--color-warm-beige)] pt-2 lg:pt-0">
        <Breadcrumb
          items={[
            { label: "Treatments", href: "/homoeopathy" },
            { label: "Skin & Aesthetics" },
          ]}
        />
        <section className="w-full pb-8 pt-3 sm:pb-10 sm:pt-5 lg:pb-16 lg:pt-12">
          <Container className={MOBILE_CONTAINER_CLASS}>
            <div className="mb-3 sm:mb-4 lg:mb-5">
              <SectionLabel withDot>Aesthetics</SectionLabel>
            </div>

            <h1 className="mb-3 font-[family-name:var(--font-playfair)] text-[30px] font-normal leading-[1.12] tracking-tight text-[var(--color-navy-deep)] sm:mb-4 sm:text-[40px] lg:mb-5 lg:text-[54px] lg:leading-[1.1]">
              Skin &amp; Aesthetic{" "}
              <span className="italic font-normal">
                Treatments in Coimbatore
              </span>
            </h1>

            <p className="mb-5 max-w-2xl text-[15.5px] leading-relaxed text-[var(--color-muted)] sm:mb-6 sm:text-[17px] lg:mb-7 lg:text-[18px]">
              Evidence-driven clinical skin treatments by Dr. Alfia — combining
              targeted procedures with barrier-safe homeopathic care.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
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
            </div>
          </Container>
        </section>
      </div>

      {/* Featured Treatment: HydraFacial */}
      <section className="w-full bg-white py-8 sm:py-12 lg:py-20">
        <Container className={MOBILE_CONTAINER_CLASS}>
          <div className="mb-5 max-w-2xl sm:mb-6 lg:mb-8">
            <SectionLabel className="mb-2 lg:mb-2.5">
              Featured Treatment
            </SectionLabel>
            <EditorialHeading as="h2">
              HydraFacial{" "}
              <span className="italic font-normal text-[var(--color-teal-dark)]">
                at NAS Clinic.
              </span>
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 rounded-3xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-ivory)] p-4 shadow-sm sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8">
            {/* Approved Photo + HydraFacial Packages Immediately Below */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white">
                <div className="relative aspect-[16/9] w-full lg:aspect-[16/10]">
                  <Image
                    src="/images/services/aesthetics.webp"
                    alt="HydraFacial clinical treatment at NAS Clinic"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* HydraFacial Packages directly below the approved photo */}
              <div className="mt-3 rounded-2xl border border-[var(--color-teal)]/25 bg-white p-4 shadow-sm lg:mt-4 lg:p-5">
                <div className="mb-2.5 flex items-center gap-2 text-[var(--color-teal-dark)] lg:mb-3">
                  <Droplets aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <h3 className="font-[family-name:var(--font-manrope)] text-[12.5px] font-bold uppercase tracking-wider text-[var(--color-navy)] lg:text-[13px]">
                    HydraFacial Packages
                  </h3>
                </div>
                <div className="divide-y divide-[var(--color-border-hairline)]">
                  {HYDRAFACIAL_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.name}
                      className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0 lg:py-2.5"
                    >
                      <span className="font-[family-name:var(--font-manrope)] text-[14.5px] font-semibold text-[var(--color-navy-deep)] lg:text-[15px]">
                        {pkg.name}
                      </span>
                      <span className="shrink-0 font-[family-name:var(--font-playfair)] text-[20px] font-semibold text-[var(--color-teal-dark)] lg:text-[22px]">
                        {pkg.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Featured Treatment Details */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div>
                <h3 className="mb-2.5 font-[family-name:var(--font-playfair)] text-[24px] font-normal text-[var(--color-navy-deep)] sm:text-[26px] lg:mb-3 lg:text-[30px]">
                  HydraFacial
                </h3>
                <p className="mb-4 text-[15px] leading-relaxed text-[var(--color-muted)] lg:mb-5 lg:text-[16px]">
                  A gentle, non-invasive multi-step facial treatment that cleanses,
                  exfoliates, clears congested pores, and infuses deep hydration
                  with minimal downtime.
                </p>

                <ul className="space-y-2 lg:space-y-2.5">
                  {treatment.benefits.slice(0, 4).map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[14px] text-[var(--color-charcoal)] lg:text-[14.5px]"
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
            </div>
          </div>
        </Container>
      </section>

      {/* Skin & Aesthetic Services */}
      <section className="w-full bg-[var(--color-surface-ivory)] pb-10 pt-10 sm:pb-12 sm:pt-12 lg:pb-14 lg:pt-20">
        <Container className={MOBILE_CONTAINER_CLASS}>
          <div className="mb-6 max-w-2xl sm:mb-8 lg:mb-10">
            <SectionLabel className="mb-2 lg:mb-2.5">
              All Skin Services
            </SectionLabel>
            <EditorialHeading as="h2">
              Clinical Care for{" "}
              <span className="italic font-normal">Every Skin Goal.</span>
            </EditorialHeading>
          </div>

          <Suspense
            fallback={
              <div className="h-64 animate-pulse rounded-2xl border border-[var(--color-border-hairline)] bg-white" />
            }
          >
            <SkinServicesDynamicContent />
          </Suspense>

        </Container>
      </section>

      {/* Acne, Pigmentation & Melasma Solutions */}
      <section className="w-full bg-white py-8 sm:py-10 lg:py-12">
        <Container className={MOBILE_CONTAINER_CLASS}>
          <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-ivory)] p-5 sm:p-6 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
              <div className="max-w-[520px]">
                <SectionLabel className="mb-2">
                  Doctor-Guided Skin Care
                </SectionLabel>
                <h3 className="mb-3 font-[family-name:var(--font-playfair)] text-[24px] font-normal leading-snug text-[var(--color-navy-deep)] sm:text-[26px] lg:text-[28px]">
                  Acne, Pigmentation &amp; Melasma Solutions
                </h3>
                <p className="text-[15px] leading-relaxed text-[var(--color-muted)]">
                  Every protocol is personalised after a clinical assessment of
                  your skin type, sensitivity, and pigmentation depth — pairing
                  in-clinic therapies with gentle home care.
                </p>
              </div>

              <div className="mx-auto w-full max-w-[320px] lg:mx-0 lg:w-[320px]">
                <ExpandablePoster
                  src="/images/skin/skin-treatment-solutions-poster.jpg"
                  alt="Skin Treatment Solutions — Acne, Pigmentation and Melasma Care at NAS Clinic"
                  width={724}
                  height={1024}
                  caption="Tap to view Skin Treatment Solutions"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* PMU SERVICES AVAILABLE (immediately below Acne, Pigmentation & Melasma Solutions) */}
      <section className="w-full border-t border-[var(--color-border-hairline)] bg-[var(--color-surface-ivory)] pb-10 pt-10 sm:pb-12 sm:pt-12 lg:pb-20 lg:pt-14">
        <Container className={MOBILE_CONTAINER_CLASS}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-12">
            {/* Heading, list & enquiry button (shown first on mobile) */}
            <div>
              <SectionLabel className="mb-2 lg:mb-2.5">
                Advanced Aesthetic Enhancements
              </SectionLabel>
              <EditorialHeading as="h2" className="mb-2.5 lg:mb-3">
                PMU Services{" "}
                <span className="italic font-normal text-[var(--color-teal-dark)]">
                  Available
                </span>
              </EditorialHeading>
              <p className="mb-5 max-w-xl text-[15px] leading-relaxed text-[var(--color-muted)] lg:mb-7 lg:text-[16px]">
                Explore permanent makeup (PMU) options for brows and lips at NAS
                Clinic.
              </p>

              <ul className="space-y-3 lg:space-y-4">
                {PMU_SERVICES.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-start gap-3 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-3.5 shadow-sm lg:p-4"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
                    />
                    <div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-[17px] font-medium text-[var(--color-navy-deep)] lg:text-[18px]">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] leading-relaxed text-[var(--color-muted)] lg:text-[14px]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Editorial Portrait with Brow & Lip Close-Ups (below on mobile, beside on desktop) */}
            <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white shadow-sm lg:mx-0">
              <Image
                src="/images/skin/pmu-brows-lips-editorial.jpg"
                alt="Permanent makeup illustration with an editorial portrait and close-ups of the brow and lips."
                width={819}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 500px"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Conditions & FAQs */}
      <section className="w-full bg-white py-10 sm:py-12 lg:py-20">
        <Container className={MOBILE_CONTAINER_CLASS}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionLabel className="mb-2.5 lg:mb-3">
                Conditions Treated
              </SectionLabel>
              <EditorialHeading as="h2" className="mb-4 lg:mb-5">
                Common{" "}
                <span className="italic font-normal">Questions.</span>
              </EditorialHeading>
              <ul className="space-y-2.5 rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-5 lg:p-6">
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
    </div>
  );
}
