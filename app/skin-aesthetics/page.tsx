import type { Metadata } from "next";
import { TreatmentPageTemplate } from "@/components/sections/TreatmentPageTemplate";
import { TREATMENTS_DATA } from "@/data/treatments";

export const metadata: Metadata = {
  title: "Skin & Aesthetic Treatments | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Evidence-driven clinical dermatology, HydraFacial MD protocols, chemical peels, and acne scar remodeling by Dr. Alfia in Coimbatore.",
};

export default function SkinAestheticsPage() {
  return (
    <TreatmentPageTemplate treatment={TREATMENTS_DATA["skin-aesthetics"]} />
  );
}
