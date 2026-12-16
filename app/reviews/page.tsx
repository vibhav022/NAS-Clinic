import type { Metadata } from "next";
import { Calendar } from "lucide-react";
import { GoogleReviewsGrid } from "@/components/sections/GoogleReviewsGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { PageHero } from "@/components/ui/PageHero";
import { CLINIC_CONFIG } from "@/config/clinic";
import { CLIENT_GOOGLE_REVIEWS } from "@/data/reviews";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Patient Reviews",
  description:
    "Explore patient feedback shared through Google about their experiences with NAS Homoeopathy & Aesthetic Clinic in R.S. Puram, Coimbatore.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Patient Reviews" }]} />
        <PageHero
          variant="beige"
          label="Patient Experiences"
          title={
            <>
              Real Experiences.{" "}
              <span className="italic font-normal">
                Genuine Patient Voices.
              </span>
            </>
          }
          subtitle="Discover experiences shared by patients who have visited NAS Homoeopathy & Aesthetic Clinic."
        />
      </div>

      <section className="w-full bg-white py-14 sm:py-20">
        <Container>
          <GoogleReviewsGrid
            reviews={CLIENT_GOOGLE_REVIEWS}
            listingUrl={CLINIC_CONFIG.location.googleReviewsUrl}
          />
        </Container>
      </section>

      <section className="w-full bg-[var(--color-surface-ivory)] px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1380px] rounded-[2rem] bg-[var(--color-navy)] px-6 py-14 text-center sm:rounded-[3rem] sm:py-16">
          <Container>
            <p className="mb-3 font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-clinical-blue)]">
              Begin Your Wellness Journey
            </p>
            <EditorialHeading
              as="h2"
              className="mx-auto mb-4 max-w-2xl text-white"
            >
              Ready to Begin Your{" "}
              <span className="italic font-normal text-[var(--color-clinical-blue)]">
                Wellness Journey?
              </span>
            </EditorialHeading>
            <p className="mx-auto mb-8 max-w-xl text-[15.5px] leading-relaxed text-white/80">
              Connect with NAS Clinic to discuss your individual healthcare and
              wellness needs.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <PrimaryButton
                href="/book-appointment"
                size="lg"
                leftIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="w-full justify-between sm:w-auto"
              >
                Book a Consultation
              </PrimaryButton>
              <SecondaryButton
                href="/contact"
                size="lg"
                className="w-full justify-center sm:w-auto"
              >
                Contact NAS Clinic
              </SecondaryButton>
            </div>
          </Container>
        </div>
      </section>
    </>
  );
}
