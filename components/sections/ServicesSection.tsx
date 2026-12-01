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
    title: "Classical Root-Cause Healing",
    image: "/images/services/homoeopathy.jpg",
    imageAlt: "Classical homoeopathy consultation and prescription at NAS Clinic",
    description:
      "Personalised constitutional mapping addressing chronic skin ailments, autoimmune flare-ups, and systemic vitality.",
    highlights: [
      "Chronic Disease Reversal",
      "Constitutional In-Depth Analysis",
      "Pediatric & Adult Immunity",
    ],
    href: "/homoeopathy",
  },
  {
    slug: "skin-aesthetics",
    category: "Aesthetics",
    title: "Clinical Dermatology & Rejuvenation",
    image: "/images/services/aesthetics.jpg",
    imageAlt: "HydraFacial and clinical dermatology treatment at NAS Clinic",
    description:
      "Evidence-driven dermatological protocols designed to safely resolve hyperpigmentation, active acne, and photoaging.",
    highlights: [
      "HydraFacial MD Protocol",
      "Chemical Peels & Pigmentation",
      "Acne & Scar Remodeling",
    ],
    href: "/skin-aesthetics",
  },
  {
    slug: "hair-care",
    category: "Trichology",
    title: "Targeted Hair & Scalp Care",
    image: "/images/services/trichology.jpg",
    imageAlt: "Targeted trichology scalp analysis and hair care at NAS Clinic",
    description:
      "Advanced follicle diagnostics combined with peptide micro-infusions and constitutional nourishment for density.",
    highlights: [
      "Regenerative Scalp Therapies",
      "Hair Fall & Alopecia Control",
      "Follicular Vitality Infusions",
    ],
    href: "/hair-care",
  },
  {
    slug: "wellness",
    category: "Wellness",
    title: "Hormonal & Lifestyle Harmony",
    image: "/images/services/wellness.jpg",
    imageAlt: "Holistic hormonal and lifestyle wellness consultation at NAS Clinic",
    description:
      "Structured clinical programs designed to balance thyroid function, PCOS, and metabolic resilience through integrative medicine.",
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
              <span className="italic font-normal">Every You.</span>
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
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
