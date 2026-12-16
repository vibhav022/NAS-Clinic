import type { Metadata } from "next";
import { TreatmentPageTemplate } from "@/components/sections/TreatmentPageTemplate";
import { TREATMENTS_DATA } from "@/data/treatments";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Classical Homoeopathy in Coimbatore",
  description:
    "Personalised constitutional homoeopathy consultations in R.S. Puram, Coimbatore and online for chronic skin, hormonal, autoimmune, and immunity concerns.",
  path: "/homoeopathy",
  image: "/images/services/homoeopathy.webp",
  imageAlt: "Classical Homoeopathy care at NAS Clinic Coimbatore",
});

export default function HomoeopathyPage() {
  return (
    <TreatmentPageTemplate
      treatment={TREATMENTS_DATA.homoeopathy}
      showAppointmentCTA={false}
    />
  );
}
