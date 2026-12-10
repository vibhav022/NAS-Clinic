import { Suspense } from "react";
import Image from "next/image";
import { connection } from "next/server";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { PrimaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { THEME_CONFIG } from "@/config/theme";
import { formatRupees, getPublishedProducts } from "@/lib/server/catalog";

async function FeaturedProductsGrid() {
  await connection();
  const products = (await getPublishedProducts()).filter(
    (p) => p.featuredOnHome
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
      {products.map((product, index) => (
        <AnimatedReveal
          key={product._id}
          delay={index * THEME_CONFIG.motion.staggerDelay}
        >
          <article className="group flex h-full flex-col rounded-2xl border border-[var(--color-border-hairline)] bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-teal)]/30 hover:shadow-[0_12px_32px_rgba(8,38,66,0.08)] md:p-4">
            {/* Product Image */}
            <div className="relative mb-3.5 aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/20 md:mb-4 md:aspect-square">
              {product.imageUrl ? (
                <Image
                  src={product.imageUrl}
                  alt={product.imageAlt || product.name}
                  fill
                  loading="lazy"
                  unoptimized={product.imageUrl.startsWith("/api/")}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                  className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105">
                  <p className="p-4 text-center font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                    Product Photo
                  </p>
                </div>
              )}
              <span className="absolute left-3 top-3 rounded bg-white/90 px-2.5 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold text-[var(--color-navy)]">
                {product.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="mb-1 flex items-baseline justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-playfair)] text-[18px] font-medium text-[var(--color-navy)]">
                    {product.name}
                  </h3>
                  {product.priceAmount !== null && (
                    <span className="shrink-0 font-[family-name:var(--font-manrope)] text-[13px] font-bold text-[var(--color-teal-dark)]">
                      {formatRupees(product.priceAmount)}
                    </span>
                  )}
                </div>
                <p className="mb-4 text-[13px] leading-5 text-[var(--color-muted)]">
                  {product.description}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--color-border-hairline)] pt-3">
                <span className="font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--color-teal-dark)]">
                  AL Beauty
                </span>
                <TextLink href={`/products/${product.slug}`} showArrow={false}>
                  Explore →
                </TextLink>
              </div>
            </div>
          </article>
        </AnimatedReveal>
      ))}
    </div>
  );
}

export function ProductsSection() {
  return (
    <section
      aria-labelledby="products-heading"
      className="w-full bg-[var(--color-surface-ivory)] py-10 md:py-20"
    >
      <Container>
        {/* Section Header */}
        <div className="mb-5 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-6">
          <div>
            <SectionLabel className="mb-2 md:mb-3">AL Beauty</SectionLabel>
            <EditorialHeading as="h2" id="products-heading">
              Your Everyday{" "}
              <span className="italic font-normal">Ritual of Care.</span>
            </EditorialHeading>
          </div>
          <div className="hidden md:block">
            <PrimaryButton href="/products" size="md">
              Explore All Products
            </PrimaryButton>
          </div>
        </div>

        {/* Product Grid */}
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-2xl border border-[var(--color-border-hairline)] bg-white"
                />
              ))}
            </div>
          }
        >
          <FeaturedProductsGrid />
        </Suspense>

        {/* Mobile-only Explore All Products CTA below cards */}
        <div className="mt-5 md:hidden">
          <PrimaryButton
            href="/products"
            size="md"
            className="min-h-[44px] w-full justify-between"
          >
            Explore All Products
          </PrimaryButton>
        </div>
      </Container>
    </section>
  );
}
