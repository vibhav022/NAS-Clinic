import { Star } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { THEME_CONFIG } from "@/config/theme";

/**
 * Testimonials shown here are sample placeholders matching the Stitch reference design.
 * Before launch, replace with client-approved, consented reviews only.
 * Do not fabricate testimonials or ratings.
 */
const TESTIMONIALS = [
  {
    id: "1",
    quote:
      "Dr. Alfia took nearly an hour during my first homoeopathic consultation to listen to details no doctor had ever asked before. Within 3 months, my chronic skin flare-ups resolved completely without harsh side effects.",
    name: "Kavitha R.",
    service: "Classical Homoeopathy",
    rating: 5,
  },
  {
    id: "2",
    quote:
      "The aesthetic suite at R.S. Puram is breathtakingly calm. I had the HydraFacial and tailored pigmentation peel — my complexion hasn't felt this clear and radiant in years.",
    name: "Pooja M.",
    service: "Clinical Aesthetics",
    rating: 5,
  },
  {
    id: "3",
    quote:
      "Living abroad in Dubai, the Online Thyroid Wellness program was seamless. The holistic dietary modifications and constitutional remedies stabilized my hormone levels steadily.",
    name: "Ayesha S.",
    service: "Online Wellness Program",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="w-full bg-[var(--color-surface-low)] py-20"
    >
      <Container>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <SectionLabel className="mb-3">Patient Voices</SectionLabel>
          <EditorialHeading as="h2" id="testimonials-heading" className="mb-4">
            Experiences That{" "}
            <span className="italic font-normal">Matter.</span>
          </EditorialHeading>
          <p className="text-[16px] leading-relaxed text-[var(--color-muted)]">
            Read genuine reflections from patients who entrusted their health
            and aesthetic care to NAS Clinic.
          </p>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review, index) => (
            <AnimatedReveal key={review.id} delay={index * THEME_CONFIG.motion.staggerDelay}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-hairline)] bg-white p-8 shadow-sm">
                <div>
                  <div
                    aria-label={`${review.rating} out of 5 stars`}
                    className="mb-5 flex items-center gap-1"
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        aria-hidden="true"
                        className="h-4 w-4 fill-[var(--color-teal)] text-[var(--color-teal)]"
                      />
                    ))}
                  </div>
                  <blockquote className="mb-5 text-[16px] italic leading-[1.7] text-[var(--color-charcoal)]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="flex items-center justify-between border-t border-[var(--color-border-hairline)] pt-4">
                  <div>
                    <cite className="not-italic font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-navy)]">
                      {review.name}
                    </cite>
                    <p className="text-[12px] text-[var(--color-outline)]">
                      {review.service}
                    </p>
                  </div>
                  <span className="font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-teal-dark)]">
                    Placeholder
                  </span>
                </figcaption>
              </figure>
            </AnimatedReveal>
          ))}
        </div>

        <div className="text-center">
          <TextLink href="/reviews">
            Read All Patient Reviews
          </TextLink>
        </div>
      </Container>
    </section>
  );
}
