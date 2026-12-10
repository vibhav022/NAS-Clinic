import { AnniversarySection } from "@/components/sections/AnniversarySection";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import { ContactSection } from "@/components/sections/ContactSection";
import { DoctorSection } from "@/components/sections/DoctorSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WellnessSection } from "@/components/sections/WellnessSection";
import type { Metadata } from "next";
import { CLINIC_CONFIG } from "@/config/clinic";
import { buildPageMetadata } from "@/lib/seo";

const homeMeta = buildPageMetadata({
  title: "NAS Clinic | Homoeopathy & Aesthetics in Coimbatore",
  description:
    "Discover personalised homoeopathy consultations, clinical skin & aesthetics, hair & scalp care, and holistic wellness at NAS Clinic — led by Dr. Alfia N in R.S. Puram, Coimbatore.",
  path: "/",
  image: "/images/dr-alfia-hero.png",
  imageAlt: `${CLINIC_CONFIG.doctor.name} at ${CLINIC_CONFIG.brand.name}`,
});

export const metadata: Metadata = {
  ...homeMeta,
  title: {
    absolute: "NAS Clinic | Homoeopathy & Aesthetics in Coimbatore",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WellnessSection />
      <ProductsSection />
      <DoctorSection />
      <AnniversarySection />
      <FAQSection />
      <AppointmentCTA />
      <ContactSection />
    </>
  );
}
