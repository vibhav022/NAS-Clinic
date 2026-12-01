import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { PRODUCTS_DATA, type ProductEntry } from "@/data/products";

export const metadata: Metadata = {
  title: "AL Beauty | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Explore AL Beauty — Rose Lip Balm SPF 20, Honey Lip Balm, Anti-Dandruff Shampoo 200 ml, Pre-Wash Anti-Dandruff Scalp Oil 200 ml, and clinical skincare.",
};

function ProductEditorialCard({
  product,
  index,
}: {
  product: ProductEntry;
  index: number;
}) {
  const whatsappUrl = CLINIC_CONFIG.getWhatsAppUrl(
    `Hello NAS Clinic, I would like to enquire about ${product.name} from AL Beauty.`
  );

  return (
    <AnimatedReveal delay={index * THEME_CONFIG.motion.staggerDelay}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#A38256]/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A38256]/55 hover:shadow-[0_14px_34px_rgba(8,38,66,0.08)]">
        {/* Product Image — keep full packaging visible */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#A38256]/15 bg-[var(--color-surface-ivory)]">
          {product.imageSrc ? (
            <Image
              src={product.imageSrc}
              alt={product.imageAlt ?? product.name}
              fill
              sizes="(max-width: 768px) 100vw, 48vw"
              className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <p className="p-4 text-center font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                {product.name}
              </p>
            </div>
          )}
          <span className="absolute left-3.5 top-3.5 rounded-full border border-[#A38256]/30 bg-white/95 px-3 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-navy-deep)]">
            {product.badge}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            {product.sizeLabel ? (
              <p className="mb-1.5 font-[family-name:var(--font-manrope)] text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#8C6D41]">
                {product.sizeLabel}
              </p>
            ) : null}
            <h3 className="mb-2 font-[family-name:var(--font-playfair)] text-[22px] font-medium text-[var(--color-navy-deep)]">
              {product.name}
            </h3>
            <p className="mb-4 text-[14px] leading-relaxed text-[var(--color-muted)]">
              {product.description}
            </p>

            <ul className="mb-5 space-y-1.5">
              {product.keyFocus.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-[13px] text-[var(--color-charcoal)]"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A38256]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--color-border-hairline)] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--color-navy-deep)] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-white transition-colors hover:bg-[var(--color-teal-dark)]"
            >
              <WhatsAppIcon
                aria-hidden="true"
                gradient
                className="h-4 w-4 shrink-0"
              />
              <span>Enquire on WhatsApp</span>
            </a>

            <TextLink href={product.href} showArrow={false}>
              Details →
            </TextLink>
          </div>
        </div>
      </article>
    </AnimatedReveal>
  );
}

export default function ProductsPage() {
  const lipCareProducts = PRODUCTS_DATA.filter(
    (p) => p.collection === "lip-care"
  );
  const hairScalpProducts = PRODUCTS_DATA.filter(
    (p) => p.collection === "hair-scalp-care"
  );
  const skincareProducts = PRODUCTS_DATA.filter(
    (p) => p.collection === "skincare"
  );

  const duoWhatsappUrl = CLINIC_CONFIG.getWhatsAppUrl(
    "Hello NAS Clinic, I would like to enquire about the Hair Care Duo (Pre-Wash Anti-Dandruff Scalp Oil + Anti-Dandruff Shampoo) from AL Beauty."
  );

  return (
    <>
      {/* 1. BLACK AL BEAUTY SKINCARE BANNER AT TOP */}
      <div className="bg-[var(--color-surface-ivory)]">
        <Breadcrumb items={[{ label: "AL Beauty" }]} />
        <section className="pb-12 pt-4 sm:pb-16 sm:pt-6">
          <Container>
            <div className="overflow-hidden rounded-2xl border border-[#A38256]/30 bg-black shadow-[0_18px_44px_rgba(8,38,66,0.12)]">
              <Image
                src="/images/products/al-beauty-banner.jpg"
                alt="AL Beauty Skincare — Doctor-Curated Formulations"
                width={1408}
                height={768}
                priority
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-7 flex flex-col items-center text-center">
              <SectionLabel className="mb-2 justify-center text-[#8C6D41]">
                AL Beauty Collection
              </SectionLabel>
              <EditorialHeading
                as="h1"
                className="mb-3 text-[var(--color-navy-deep)]"
              >
                Your Everyday{" "}
                <span className="italic font-normal text-[#8C6D41]">
                  Ritual of Care.
                </span>
              </EditorialHeading>
              <p className="mb-6 max-w-2xl text-[15.5px] leading-relaxed text-[var(--color-muted)]">
                Thoughtfully curated lip, scalp, and skin formulations designed
                to complement clinical care at NAS Clinic.
              </p>
              <Link
                href="#collection"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#A38256]/40 bg-[var(--color-navy-deep)] px-7 py-3 font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#8C6D41]"
              >
                <span>Explore the Collection</span>
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </Container>
        </section>
      </div>

      {/* 2. LIP CARE */}
      <section
        id="collection"
        className="w-full scroll-mt-24 bg-white py-14 sm:py-20"
      >
        <Container>
          <div className="mb-10 max-w-2xl">
            <SectionLabel className="mb-2 text-[#8C6D41]">
              Lip Care
            </SectionLabel>
            <EditorialHeading
              as="h2"
              className="text-[var(--color-navy-deep)]"
            >
              Daily Lip{" "}
              <span className="italic font-normal">Nourishment &amp; SPF.</span>
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {lipCareProducts.map((product, index) => (
              <ProductEditorialCard
                key={product.slug}
                product={product}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* 3. HAIR & SCALP CARE + HAIR CARE DUO */}
      <section className="w-full bg-[var(--color-surface-ivory)] py-14 sm:py-20">
        <Container>
          <div className="mb-10 max-w-2xl">
            <SectionLabel className="mb-2 text-[#8C6D41]">
              Hair &amp; Scalp Care
            </SectionLabel>
            <EditorialHeading
              as="h2"
              className="text-[var(--color-navy-deep)]"
            >
              Botanical{" "}
              <span className="italic font-normal">Scalp Cleansing.</span>
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {hairScalpProducts.map((product, index) => (
              <ProductEditorialCard
                key={product.slug}
                product={product}
                index={index}
              />
            ))}
          </div>

          {/* Hair Care Duo Feature */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#A38256]/30 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionLabel className="mb-2 text-[#8C6D41]">
                  Two-Step Routine
                </SectionLabel>
                <EditorialHeading
                  as="h3"
                  className="mb-3 text-[var(--color-navy-deep)]"
                >
                  Hair Care{" "}
                  <span className="italic font-normal text-[#8C6D41]">Duo</span>
                </EditorialHeading>
                <p className="mb-6 text-[15px] leading-relaxed text-[var(--color-muted)]">
                  Pair our Pre-Wash Anti-Dandruff Scalp Oil and Anti-Dandruff
                  Shampoo together as a complete two-step scalp care routine.
                </p>

                <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#A38256]/20 bg-[var(--color-surface-ivory)] p-4">
                    <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[#8C6D41]">
                      Step 1: Pre-Wash Scalp Oil
                    </span>
                    <p className="mt-1.5 font-[family-name:var(--font-playfair)] text-[18px] font-medium text-[var(--color-navy-deep)]">
                      Pre-Wash Anti-Dandruff Scalp Oil, 200 ml
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--color-muted)]">
                      Tea tree oil, argan oil &amp; black seed oil.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#A38256]/20 bg-[var(--color-surface-ivory)] p-4">
                    <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[#8C6D41]">
                      Step 2: Anti-Dandruff Shampoo
                    </span>
                    <p className="mt-1.5 font-[family-name:var(--font-playfair)] text-[18px] font-medium text-[var(--color-navy-deep)]">
                      Anti-Dandruff Shampoo, 200 ml
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--color-muted)]">
                      Tea tree, witch hazel &amp; rosemary.
                    </p>
                  </div>
                </div>

                <a
                  href={duoWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--color-navy-deep)] px-6 py-3 font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-teal-dark)] sm:w-auto"
                >
                  <WhatsAppIcon
                    aria-hidden="true"
                    gradient
                    className="h-4 w-4 shrink-0"
                  />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>

              {/* Duo Bottles Visual */}
              <div className="grid grid-cols-2 gap-4 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#A38256]/20 bg-[var(--color-surface-ivory)] p-3 text-center">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src="/images/products/pre-wash-scalp-oil.jpg"
                      alt="Step 1: Pre-Wash Scalp Oil 200 ml"
                      fill
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-2 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[#8C6D41]">
                    Step 1: Oil
                  </p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#A38256]/20 bg-[var(--color-surface-ivory)] p-3 text-center">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src="/images/products/anti-dandruff-shampoo.jpg"
                      alt="Step 2: Anti-Dandruff Shampoo 200 ml"
                      fill
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-2 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-wider text-[#8C6D41]">
                    Step 2: Shampoo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SKINCARE FORMULATIONS */}
      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <div className="mb-10 max-w-2xl">
            <SectionLabel className="mb-2 text-[#8C6D41]">
              Skincare Formulations
            </SectionLabel>
            <EditorialHeading
              as="h2"
              className="text-[var(--color-navy-deep)]"
            >
              Daily{" "}
              <span className="italic font-normal">Skin Barrier Care.</span>
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skincareProducts.map((product, index) => (
              <ProductEditorialCard
                key={product.slug}
                product={product}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      <AppointmentCTA />
    </>
  );
}
