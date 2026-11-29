import type { Metadata } from "next";
import { Star } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { THEME_CONFIG } from "@/config/theme";

export const metadata: Metadata = {
  title: "Patient Reviews | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Patient reflections on classical homoeopathy, clinical aesthetics, and online wellness consultations at NAS Clinic.",
};

/**
 * Sample placeholders matching TestimonialsSection.tsx.
 * Replace with client-approved, consented patient reviews before launch.
 */
const REVIEWS = [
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

export default function ReviewsPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Patient Reviews" }]} />
        <PageHero
          variant="beige"
          label="Patient Voices"
          title={
            <>
              Experiences That{" "}
              <span className="italic font-normal">Matter.</span>
            </>
          }
          subtitle="Reflections from patients across classical homoeopathy, clinical aesthetics, and online wellness."
        />
      </div>

      <section className="w-full bg-white py-20">
        <Container>
          <div className="mb-10 rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-4 text-[13px] text-[var(--color-muted)]">
            <span className="font-semibold text-[var(--color-navy)]">
              Placeholder Notice:
            </span>{" "}
            The sample reflections below are layout placeholders and will be
            replaced with verified, patient-consented reviews prior to launch.
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review, index) => (
              <AnimatedReveal
                key={review.id}
                delay={index * THEME_CONFIG.motion.staggerDelay}
              >
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-8">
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
        </Container>
      </section>

      <AppointmentCTA />
    </>
  );
}
