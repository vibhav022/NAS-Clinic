import { ArrowUpRight, ExternalLink, Star } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { ReviewerAvatar } from "@/components/ui/ReviewerAvatar";
import { THEME_CONFIG } from "@/config/theme";
import type { ClientGoogleReview } from "@/data/reviews";

interface GoogleReviewsGridProps {
  reviews: ClientGoogleReview[];
  listingUrl: string;
}

export function GoogleReviewsGrid({
  reviews,
  listingUrl,
}: GoogleReviewsGridProps) {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <AnimatedReveal
            key={review.id}
            delay={THEME_CONFIG.motion.staggerDelay * (index % 3)}
            className="h-full"
          >
            <figure className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-teal)]/30 hover:shadow-[0_12px_32px_rgba(8,38,66,0.08)] sm:p-7">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-navy)] shadow-[0_1px_2px_rgba(8,38,66,0.06)]">
                      {review.source}
                    </span>
                    {typeof review.rating === "number" && (
                      <div
                        aria-label={`${review.rating} out of 5 stars`}
                        className="flex items-center gap-0.5"
                      >
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star
                            key={i}
                            aria-hidden="true"
                            className="h-3.5 w-3.5 fill-[var(--color-teal-dark)] text-[var(--color-teal-dark)]"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-[12px] font-medium text-[var(--color-muted)]">
                    {review.relativeDate}
                  </span>
                </div>

                <blockquote className="mb-6 text-[15px] leading-[1.75] text-[var(--color-charcoal)]">
                  &ldquo;{review.originalText}&rdquo;
                </blockquote>
              </div>

              <figcaption className="border-t border-[var(--color-border-hairline)] pt-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <ReviewerAvatar
                      name={review.reviewerName}
                      initials={review.initials}
                      avatarUrl={review.avatarUrl}
                    />
                    <div className="min-w-0">
                      <cite className="block truncate not-italic font-[family-name:var(--font-manrope)] text-[14px] font-bold text-[var(--color-navy)]">
                        {review.reviewerName}
                      </cite>
                      <p className="truncate text-[12px] text-[var(--color-muted)]">
                        {review.reviewerMetadata}
                      </p>
                    </div>
                  </div>

                  <a
                    href={review.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1 font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-teal-dark)] hover:underline"
                  >
                    <span>View Reviews on Google</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </figcaption>
            </figure>
          </AnimatedReveal>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 text-center">
        <a
          href={listingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#0c7a78] via-[#006a68] to-[#005553] px-7 py-3 font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span>Read More Reviews on Google</span>
          <ExternalLink aria-hidden="true" className="h-4 w-4" />
        </a>
        <p className="max-w-xl text-[12.5px] leading-relaxed text-[var(--color-muted)]">
          Patient reviews reflect individual experiences and are not a guarantee
          of treatment outcomes.
        </p>
      </div>
    </div>
  );
}
