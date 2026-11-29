import type { Metadata } from "next";
import Image from "next/image";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { TextLink } from "@/components/ui/TextLink";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { PRODUCTS_DATA } from "@/data/products";

export const metadata: Metadata = {
  title: "AL Beauty | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Explore AL Beauty — doctor-curated skincare and trichology formulations designed to complement clinical care at NAS Clinic.",
};

export default function ProductsPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "AL Beauty" }]} />
        <PageHero
          variant="beige"
          label="AL Beauty"
          title={
            <>
              Your Everyday{" "}
              <span className="italic font-normal">Ritual of Care.</span>
            </>
          }
          subtitle="Thoughtfully curated formulations designed to support your skin barrier and scalp vitality alongside clinical guidance from Dr. Alfia."
          actions={
            <PrimaryButton
              href={CLINIC_CONFIG.getWhatsAppUrl(
                "Hello NAS Clinic, I would like guidance on AL Beauty products."
              )}
              external
              size="md"
            >
              Enquire on WhatsApp
            </PrimaryButton>
          }
        />
      </div>

      <section className="w-full bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS_DATA.map((product, index) => (
              <AnimatedReveal
                key={product.slug}
                delay={index * THEME_CONFIG.motion.staggerDelay}
              >
                <article className="group flex h-full flex-col rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-4 transition-shadow duration-300 hover:shadow-[var(--shadow-whisper)]">
                  <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/25">
                    {product.imageSrc ? (
                      <Image
                        src={product.imageSrc}
                        alt={product.imageAlt ?? product.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                        className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center transition-transform duration-500 group-hover:scale-105">
                        <p className="p-4 text-center font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                          Product Photo Placeholder
                        </p>
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded bg-white/95 px-2.5 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold text-[var(--color-navy)]">
                      {product.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h2 className="mb-1.5 font-[family-name:var(--font-playfair)] text-[20px] font-medium text-[var(--color-navy)]">
                        {product.name}
                      </h2>
                      <p className="mb-4 text-[13px] leading-relaxed text-[var(--color-muted)]">
                        {product.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--color-border-hairline)] pt-3">
                      <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-teal-dark)]">
                        {product.category}
                      </span>
                      <TextLink href={product.href} showArrow={false}>
                        Details →
                      </TextLink>
                    </div>
                  </div>
                </article>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      <AppointmentCTA />
    </>
  );
}
