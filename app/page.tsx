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

export const metadata: Metadata = {
  title: `${CLINIC_CONFIG.brand.name} | Homoeopathy & Aesthetic Clinic in ${CLINIC_CONFIG.location.shortAddress}`,
  description:
    "Discover personalised homoeopathy consultations, modern aesthetic treatments and holistic wellness care at NAS Clinic — led by Dr. Alfia in R.S. Puram, Coimbatore.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <DoctorSection />
      <AnniversarySection />
      <WellnessSection />
      <ProductsSection />
      <FAQSection />
      <AppointmentCTA />
      <ContactSection />
    </>
  );
}
