import Image from "next/image";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { THEME_CONFIG } from "@/config/theme";

const TREATMENTS = [
  {
    slug: "homoeopathy",
    category: "Homoeopathy",
    title: "Personalised Homoeopathy Care",
    image: "/images/services/homoeopathy.webp",
    imageAlt: "Personalised homoeopathy consultation and prescription at NAS Clinic",
    description:
      "Detailed individual health assessment addressing chronic skin ailments, autoimmune flare-ups, and systemic vitality.",
    highlights: [
      "Consultations for Chronic Health Concerns",
      "Detailed Individual Health Assessment",
      "Homoeopathy Consultations for Children & Adults",
    ],
    href: "/homoeopathy",
  },
  {
    slug: "skin-aesthetics",
    category: "Aesthetics",
    title: "Skin & Aesthetic Treatments",
    image: "/images/services/aesthetics.webp",
    imageAlt: "HydraFacial and clinical skin & aesthetics treatment at NAS Clinic",
    description:
      "Evidence-driven aesthetic protocols designed to help manage hyperpigmentation, active acne, and photoaging.",
    highlights: [
      "HydraFacial",
      "Chemical Peels & Pigmentation",
      "Acne & Scar Remodeling",
    ],
    href: "/skin-aesthetics",
  },
  {
    slug: "hair-care",
    category: "Hair & Scalp",
    title: "Hair & Scalp Care",
    image: "/images/services/hair-scalp.webp",
    imageAlt: "Hair and scalp diagnostics and care at NAS Clinic",
    description:
      "Doctor-guided scalp diagnostics combined with OLT, mesotherapy, and individualised homoeopathy consultations.",
    highlights: [
      "OLT (Oxygen Laser Therapy)",
      "Hair Mesotherapy",
      "High Frequency Scalp Comb",
    ],
    href: "/hair-care",
  },
  {
    slug: "wellness",
    category: "Wellness",
    title: "Hormonal Health & Wellness",
    image: "/images/services/wellness.webp",
    imageAlt: "Holistic hormonal health and wellness consultation at NAS Clinic",
    description:
      "Structured clinical programs designed to support thyroid health & lifestyle management, PCOS, and metabolic resilience through integrative medicine.",
    highlights: [
      "Online Thyroid Protocol",
      "PCOS & Hormonal Balance",
      "Therapeutic Nutrition & Yoga",
    ],
    href: "/wellness",
  },
];

export function ServicesSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="services-heading"
      className="w-full scroll-mt-24 bg-[var(--color-surface-ivory)] py-10 md:py-20"
    >
      <Container>
        {/* Section Header */}
        <div className="mb-5 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-6">
          <div>
            <SectionLabel className="mb-2 md:mb-3">Our Expertise</SectionLabel>
            <EditorialHeading as="h2" id="services-heading">
              Personalised Care for{" "}
              <span className="italic font-normal">Your Skin, Hair & Health.</span>
            </EditorialHeading>
          </div>
        </div>

        {/* Treatment Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {TREATMENTS.map((treatment, index) => (
            <AnimatedReveal key={treatment.slug} delay={index * THEME_CONFIG.motion.staggerDelay}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-teal)]/30 hover:shadow-[0_12px_32px_rgba(8,38,66,0.08)]">
                {/* Category Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface-container)] md:aspect-auto md:h-56">
                  <Image
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 290px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-teal-dark)] backdrop-blur-sm md:left-4 md:top-4">
                    {treatment.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-4 md:p-6">
                  <div>
                    <h3 className="mb-1.5 font-[family-name:var(--font-playfair)] text-[18px] font-medium leading-[26px] text-[var(--color-navy)] md:mb-2.5">
                      {treatment.title}
                    </h3>
                    <p className="mb-3.5 text-[13px] leading-5 text-[var(--color-muted)] md:mb-4">
                      {treatment.description}
                    </p>
                    <ul className="mb-5 hidden space-y-2 md:block">
                      {treatment.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-[13px] text-[var(--color-charcoal)]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal)]"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-[var(--color-border-hairline)] pt-4">
                    <TextLink href={treatment.href}>Explore Treatment</TextLink>
                  </div>
                </div>
              </article>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
