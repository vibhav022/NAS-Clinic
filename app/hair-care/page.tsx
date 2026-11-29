import type { Metadata } from "next";
import { TreatmentPageTemplate } from "@/components/sections/TreatmentPageTemplate";
import { TREATMENTS_DATA } from "@/data/treatments";

export const metadata: Metadata = {
  title: "Hair & Scalp Care | NAS Homoeopathy & Aesthetic Clinic",
  description:
    "Targeted trichology diagnostics, constitutional nourishment, and regenerative scalp therapies for hair fall and alopecia at NAS Clinic.",
};

export default function HairCarePage() {
  return <TreatmentPageTemplate treatment={TREATMENTS_DATA["hair-care"]} />;
}
