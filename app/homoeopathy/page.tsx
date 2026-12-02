import type { Metadata } from "next";
import { TreatmentPageTemplate } from "@/components/sections/TreatmentPageTemplate";
import { TREATMENTS_DATA } from "@/data/treatments";

export const metadata: Metadata = {
  title: "Classical Homoeopathy | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Personalised constitutional homoeopathy consultations in R.S. Puram, Coimbatore and online for chronic skin, hormonal, autoimmune, and immunity concerns.",
};

export default function HomoeopathyPage() {
  return (
    <TreatmentPageTemplate
      treatment={TREATMENTS_DATA.homoeopathy}
      showAppointmentCTA={false}
    />
  );
}
