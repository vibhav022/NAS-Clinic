import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { connection } from "next/server";
import { CheckCircle2 } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { LoadingState } from "@/components/ui/LoadingState";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { formatRupees, getPublishedProducts } from "@/lib/server/catalog";
import { buildPageMetadata } from "@/lib/seo";
import type { StoredProductItem } from "@/lib/server/store";

export const metadata: Metadata = buildPageMetadata({
  title: "AL Beauty Skincare & Hair Care Collection",
  description:
    "Explore AL Beauty by NAS Clinic in Coimbatore — Rose Lip Balm SPF 20, Honey Lip Balm, Anti-Dandruff Shampoo 200 ml, Pre-Wash Scalp Oil 200 ml, and clinical skincare.",
  path: "/products",
  image: "/images/products/al-beauty-banner.jpg",
  imageAlt: "AL Beauty Skincare Collection at NAS Clinic",
});

function ProductEditorialCard({
  product,
  index,
}: {
  product: StoredProductItem;
  index: number;
}) {
  const whatsappUrl = CLINIC_CONFIG.getWhatsAppUrl(
    `Hello NAS Clinic, I would like to enquire about ${product.name} from AL Beauty.`
  );

  return (
    <AnimatedReveal delay={index * THEME_CONFIG.motion.staggerDelay}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#A38256]/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A38256]/55 hover:shadow-[0_14px_34px_rgba(8,38,66,0.08)]">
        {/* Product Image — keep full packaging visible */}
        <div className="relative h-52 w-full overflow-hidden border-b border-[#A38256]/15 bg-[var(--color-surface-ivory)] sm:h-56">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.imageAlt || product.name}
              fill
              unoptimized={product.imageUrl.startsWith("/api/")}
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <p className="p-4 text-center font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                {product.name}
              </p>
            </div>
          )}
          <span className="absolute left-3 top-3 rounded-full border border-[#A38256]/30 bg-white/95 px-2.5 py-0.5 font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-[var(--color-navy-deep)]">
            {product.badge}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            {product.sizeLabel ? (
              <p className="mb-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#8C6D41]">
                {product.sizeLabel}
              </p>
            ) : null}
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <h3 className="font-[family-name:var(--font-playfair)] text-[19px] font-medium leading-snug text-[var(--color-navy-deep)]">
                {product.name}
              </h3>
              {product.priceAmount !== null && (
                <span className="shrink-0 font-[family-name:var(--font-manrope)] text-[15px] font-bold text-[var(--color-teal-dark)]">
                  {formatRupees(product.priceAmount)}
                </span>
              )}
            </div>
            <p className="mb-3.5 text-[13.5px] leading-relaxed text-[var(--color-muted)]">
              {product.description}
            </p>

            {product.keyFocus.length > 0 && (
              <ul className="mb-4 space-y-1">
                {product.keyFocus.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-[12.5px] text-[var(--color-charcoal)]"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A38256]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--color-border-hairline)] pt-3.5 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-[var(--color-navy-deep)] px-4 py-2 font-[family-name:var(--font-manrope)] text-[12.5px] font-semibold text-white transition-colors hover:bg-[var(--color-teal-dark)]"
            >
              <WhatsAppIcon
                aria-hidden="true"
                gradient
                className="h-4 w-4 shrink-0"
              />
              <span>Enquire on WhatsApp</span>
            </a>

            <TextLink href={`/products/${product.slug}`} showArrow={false}>
              Details →
            </TextLink>
          </div>
        </div>
      </article>
    </AnimatedReveal>
  );
}

async function ProductsCollectionContent() {
  await connection();
  const products = await getPublishedProducts();
  const lipCareProducts = products.filter((p) => p.collection === "lip-care");
  const hairScalpProducts = products.filter(
    (p) => p.collection === "hair-scalp-care"
  );
  const skincareProducts = products.filter((p) => p.collection === "skincare");

  const duoWhatsappUrl = CLINIC_CONFIG.getWhatsAppUrl(
    "Hello NAS Clinic, I would like to enquire about the Hair Care Duo (Pre-Wash Anti-Dandruff Scalp Oil + Anti-Dandruff Shampoo) from AL Beauty."
  );

  return (
    <>
      {/* 1. BLACK AL BEAUTY SKINCARE BANNER AT TOP */}
      <div className="bg-[var(--color-surface-ivory)]">
        <Breadcrumb items={[{ label: "AL Beauty" }]} />
        <section className="pb-10 pt-4 sm:pb-12 sm:pt-6">
          <Container>
            <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#A38256]/30 bg-black shadow-[0_18px_44px_rgba(8,38,66,0.12)]">
              <div className="relative aspect-[2/1] w-full">
                <Image
                  src="/images/products/al-beauty-banner.jpg"
                  alt="AL Beauty Skincare — Doctor-Curated Formulations"
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 896px"
                  className="object-cover object-bottom"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center text-center">
              <SectionLabel className="mb-2 justify-center text-[#8C6D41]">
                AL Beauty Collection
              </SectionLabel>
              <EditorialHeading
                as="h1"
                className="mb-3 text-[var(--color-navy-deep)]"
              >
                Everyday{" "}
                <span className="italic font-normal text-[#8C6D41]">
                  Skin &amp; Hair Care.
                </span>
              </EditorialHeading>
              <p className="max-w-2xl text-[15.5px] leading-relaxed text-[var(--color-muted)]">
                Thoughtfully curated lip, scalp, and skin formulations designed
                to complement clinical care at NAS Clinic.
              </p>
            </div>
          </Container>
        </section>
      </div>

      {/* 2. LIP CARE */}
      <section
        id="collection"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <Container>
          <div className="mb-7 max-w-2xl">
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

          <div className="grid max-w-[816px] grid-cols-1 gap-5 md:grid-cols-2">
            {lipCareProducts.map((product, index) => (
              <ProductEditorialCard
                key={product._id}
                product={product}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* 3. HAIR & SCALP CARE + HAIR CARE DUO */}
      <section className="w-full bg-[var(--color-surface-ivory)] py-10 sm:py-14">
        <Container>
          <div className="mb-7 max-w-2xl">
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

          <div className="grid max-w-[816px] grid-cols-1 gap-5 md:grid-cols-2">
            {hairScalpProducts.map((product, index) => (
              <ProductEditorialCard
                key={product.slug}
                product={product}
                index={index}
              />
            ))}
          </div>

          {/* Hair Care Duo Feature */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#A38256]/30 bg-white p-5 shadow-sm sm:p-6 lg:p-7">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionLabel className="mb-2 text-[#8C6D41]">
                  Two-Step Routine
                </SectionLabel>
                <EditorialHeading
                  as="h3"
                  className="mb-2 text-[var(--color-navy-deep)]"
                >
                  Hair Care{" "}
                  <span className="italic font-normal text-[#8C6D41]">Duo</span>
                </EditorialHeading>
                <p className="mb-4 text-[14.5px] leading-relaxed text-[var(--color-muted)]">
                  Pair our Pre-Wash Anti-Dandruff Scalp Oil and Anti-Dandruff
                  Shampoo together as a complete two-step scalp care routine.
                </p>

                <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#A38256]/20 bg-[var(--color-surface-ivory)] p-3.5">
                    <span className="font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-[#8C6D41]">
                      Step 1: Pre-Wash Scalp Oil
                    </span>
                    <p className="mt-1 font-[family-name:var(--font-playfair)] text-[16px] font-medium text-[var(--color-navy-deep)]">
                      Pre-Wash Anti-Dandruff Scalp Oil, 200 ml
                    </p>
                    <p className="mt-1 text-[12.5px] text-[var(--color-muted)]">
                      Tea tree oil, argan oil &amp; black seed oil.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#A38256]/20 bg-[var(--color-surface-ivory)] p-3.5">
                    <span className="font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-[#8C6D41]">
                      Step 2: Anti-Dandruff Shampoo
                    </span>
                    <p className="mt-1 font-[family-name:var(--font-playfair)] text-[16px] font-medium text-[var(--color-navy-deep)]">
                      Anti-Dandruff Shampoo, 200 ml
                    </p>
                    <p className="mt-1 text-[12.5px] text-[var(--color-muted)]">
                      Tea tree, witch hazel &amp; rosemary.
                    </p>
                  </div>
                </div>

                <a
                  href={duoWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[var(--color-navy-deep)] px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-white transition-colors hover:bg-[var(--color-teal-dark)] sm:w-auto"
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
              <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#A38256]/20 bg-[var(--color-surface-ivory)] p-2.5 text-center">
                  <div className="relative h-40 w-full sm:h-44">
                    <Image
                      src="/images/products/pre-wash-scalp-oil.jpg"
                      alt="Step 1: Pre-Wash Scalp Oil 200 ml"
                      fill
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-1.5 font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-[#8C6D41]">
                    Step 1: Oil
                  </p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#A38256]/20 bg-[var(--color-surface-ivory)] p-2.5 text-center">
                  <div className="relative h-40 w-full sm:h-44">
                    <Image
                      src="/images/products/anti-dandruff-shampoo.webp"
                      alt="Step 2: Anti-Dandruff Shampoo 200 ml"
                      fill
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-1.5 font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-[#8C6D41]">
                    Step 2: Shampoo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SKINCARE FORMULATIONS */}
      <section className="w-full bg-white py-10 sm:py-14">
        <Container>
          <div className="mb-7 max-w-2xl">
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

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skincareProducts.map((product, index) => (
              <ProductEditorialCard
                key={product._id}
                product={product}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <section className="w-full bg-[var(--color-surface-ivory)] py-24">
          <Container>
            <LoadingState label="Loading AL Beauty collection..." />
          </Container>
        </section>
      }
    >
      <ProductsCollectionContent />
    </Suspense>
  );
}
