import type { Metadata } from "next";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { GallerySection } from "@/components/sections/GallerySection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { THEME_CONFIG } from "@/config/theme";

export const metadata: Metadata = {
  title: "Clinic Gallery | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Explore the calm, physician-led environment at NAS Homoeopathy & Aesthetic Clinic in R.S. Puram, Coimbatore.",
};

const GALLERY_SPACES = [
  {
    id: "reception",
    label: "Arrival",
    title: "Serene Clinic Reception & Lounge",
    caption: "A calm, unhurried welcome space in R.S. Puram, Coimbatore.",
  },
  {
    id: "consultation",
    label: "Consultation",
    title: "Doctor's Private Chamber",
    caption: "Dedicated space for unhurried constitutional case-taking.",
  },
  {
    id: "aesthetic",
    label: "Therapy",
    title: "Advanced Aesthetic Suite",
    caption: "Clinical environment for HydraFacial MD, peels & skin protocols.",
  },
  {
    id: "diagnostic",
    label: "Diagnostics",
    title: "Clinical Dermatology & Trichology Center",
    caption: "Focused assessment for skin barrier and scalp health.",
  },
];

export default function GalleryPage() {
  return (
    <>
      <div className="bg-[var(--color-warm-beige)]">
        <Breadcrumb items={[{ label: "Gallery" }]} />
        <PageHero
          variant="beige"
          label="Sanctuary"
          title={
            <>
              The Clinic{" "}
              <span className="italic font-normal">Environment.</span>
            </>
          }
          subtitle="A glimpse into our R.S. Puram clinic spaces. Authentic clinic photographs will replace these placeholders once supplied by the clinic."
        />
      </div>

      <section className="w-full bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {GALLERY_SPACES.map((item, idx) => (
              <AnimatedReveal
                key={item.id}
                delay={idx * THEME_CONFIG.motion.staggerDelay}
              >
                <figure className="overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)]">
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/30">
                    <p className="p-8 text-center font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                      {item.title} Photo Placeholder
                    </p>
                  </div>
                  <figcaption className="p-6">
                    <span className="mb-1 block font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-teal-dark)]">
                      {item.label}
                    </span>
                    <h2 className="mb-1 font-[family-name:var(--font-playfair)] text-[22px] font-normal text-[var(--color-navy)]">
                      {item.title}
                    </h2>
                    <p className="text-[14px] text-[var(--color-muted)]">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      <GallerySection showExploreLink={false} />

      <AppointmentCTA />
    </>
  );
}
