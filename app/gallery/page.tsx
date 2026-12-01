import type { Metadata } from "next";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { GallerySection } from "@/components/sections/GallerySection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Clinic Gallery | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Explore the calm, physician-led environment at NAS Homoeopathy & Aesthetic Clinic in R.S. Puram, Coimbatore.",
};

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
          subtitle="Explore our R.S. Puram clinic spaces — updated live from the clinic gallery manager."
        />
      </div>

      <GallerySection showExploreLink={false} />

      <AppointmentCTA />
    </>
  );
}
