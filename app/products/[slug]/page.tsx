import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { getProductBySlug, PRODUCTS_DATA } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS_DATA.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found | AL Beauty" };
  }
  return {
    title: `${product.name} | AL Beauty — NAS Clinic`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb
          items={[
            { label: "AL Beauty", href: "/products" },
            { label: product.name },
          ]}
        />
      </div>

      <section className="w-full bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Product Image */}
            <div className="space-y-4 lg:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-gradient-to-br from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/25">
                {product.imageSrc ? (
                  <Image
                    src={product.imageSrc}
                    alt={product.imageAlt ?? product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain p-4"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <p className="p-8 text-center font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                      {product.name}
                    </p>
                  </div>
                )}
                <span className="absolute left-4 top-4 rounded bg-white/95 px-3 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold text-[var(--color-navy)]">
                  {product.badge}
                </span>
              </div>

              {product.secondaryImageSrc ? (
                <div className="overflow-hidden rounded-2xl border border-[#A38256]/25 bg-[var(--color-surface-ivory)] p-3">
                  <Image
                    src={product.secondaryImageSrc}
                    alt={product.secondaryImageAlt ?? product.name}
                    width={724}
                    height={905}
                    className="h-auto w-full rounded-xl object-contain"
                  />
                </div>
              ) : null}
            </div>

            {/* Product Details */}
            <div className="lg:col-span-7">
              <SectionLabel className="mb-3">
                AL Beauty · {product.category}
              </SectionLabel>
              <EditorialHeading as="h1" className="mb-5">
                {product.name}
              </EditorialHeading>
              <p className="mb-8 text-[17px] leading-relaxed text-[var(--color-muted)]">
                {product.description}
              </p>

              <div className="mb-8 rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-6">
                <h2 className="mb-3 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-teal-dark)]">
                  Key Focus
                </h2>
                <ul className="space-y-2.5">
                  {product.keyFocus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-[var(--color-charcoal)]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-teal)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="mb-2 font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-navy)]">
                  Suggested Usage
                </h2>
                <p className="text-[15px] leading-relaxed text-[var(--color-muted)]">
                  {product.usage}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <PrimaryButton
                  href={CLINIC_CONFIG.getWhatsAppUrl(
                    `Hello NAS Clinic, I would like to enquire about ${product.name} from AL Beauty.`
                  )}
                  external
                  size="lg"
                  leftIcon={
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  }
                >
                  Enquire on WhatsApp
                </PrimaryButton>
                <SecondaryButton href="/book-appointment" size="lg">
                  Book Skin Consultation
                </SecondaryButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <AppointmentCTA />
    </>
  );
}
