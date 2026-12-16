import type { TreatmentCardData } from "@/types";

export const TREATMENTS_DATA: Record<string, TreatmentCardData & {
  fullDescription: string;
  benefits: string[];
  conditions: string[];
  process: { step: string; description: string }[];
  faqs: { question: string; answer: string }[];
}> = {
  homoeopathy: {
    slug: "homoeopathy",
    category: "Homoeopathy",
    title: "Classical Homoeopathy",
    description:
      "Detailed individual health assessment addressing chronic skin ailments, autoimmune flare-ups, and systemic vitality.",
    fullDescription:
      "Classical homoeopathy at NAS Clinic is a deeply personalised, root-cause approach to healing. Dr. Alfia conducts thorough constitutional case-taking â€” exploring your medical history, lifestyle, emotional patterns, and physical symptoms â€” to select a single, precisely indicated remedy that stimulates your body's innate healing intelligence.",
    highlights: [
      "Consultations for Chronic Health Concerns",
      "Detailed Individual Health Assessment",
      "Homoeopathy Consultations for Children & Adults",
    ],
    benefits: [
      "Addresses the root constitutional cause, not just symptoms",
      "Safe for all ages including children and during pregnancy",
      "No known drug interactions or side effects",
      "Strengthens overall immunity and vitality",
      "Effective for skin, hormonal, respiratory, and metabolic conditions",
    ],
    conditions: [
      "Chronic Skin Conditions (Eczema, Psoriasis, Urticaria)",
      "Autoimmune Disorders",
      "Thyroid & Hormonal Imbalances",
      "Recurrent Infections & Immune Deficiency",
      "Digestive & Metabolic Disorders",
      "Paediatric Health Issues",
      "Anxiety, Stress & Sleep Disorders",
      "Allergies & Respiratory Conditions",
    ],
    process: [
      {
        step: "Constitutional Case-Taking",
        description:
          "A 45â€“60 minute in-depth consultation exploring your complete medical, emotional, and lifestyle history.",
      },
      {
        step: "Remedy Selection",
        description:
          "Dr. Alfia analyses your unique constitutional pattern to select the single most appropriate homoeopathic remedy.",
      },
      {
        step: "Treatment & Follow-Up",
        description:
          "Periodic follow-up consultations assess your response and refine the treatment as your vitality improves.",
      },
    ],
    faqs: [
      {
        question: "How long does homoeopathic treatment take?",
        answer:
          "Duration varies depending on the nature, chronicity, and depth of the condition. Acute conditions often respond within days; chronic conditions typically require several months of consistent treatment.",
      },
      {
        question: "Can I take homoeopathy alongside my current medication?",
        answer:
          "In most cases, homoeopathic remedies are compatible with conventional medications. Dr. Alfia will review your current medications during the consultation.",
      },
      {
        question: "Is homoeopathy available online?",
        answer:
          "Yes. Dr. Alfia conducts comprehensive video consultations for patients across India and internationally, with remedies couriered to your address.",
      },
    ],
    imageSrc: "/images/hero-clinic-placeholder.svg",
    imageAlt: "Homoeopathic medicine preparation â€” NAS Clinic",
    href: "/homoeopathy",
  },

  "skin-aesthetics": {
    slug: "skin-aesthetics",
    category: "Aesthetics",
    title: "Skin & Aesthetic Treatments",
    description:
      "Evidence-driven aesthetic protocols designed to help manage hyperpigmentation, active acne, and photoaging.",
    fullDescription:
      "NAS Clinic's aesthetic suite combines evidence-based clinical skin & aesthetics with the warmth of personalised care. Every procedure begins with a thorough dermoscopic skin analysis by Dr. Alfia â€” ensuring the protocol chosen precisely matches your skin's condition, barrier tolerance, and aesthetic goals.",
    highlights: [
      "HydraFacial",
      "Chemical Peels & Pigmentation",
      "Acne & Scar Remodeling",
    ],
    benefits: [
      "Clinically assessed and customised to your exact skin type",
      "Non-invasive procedures with minimal downtime",
      "Addresses hyperpigmentation, acne, scarring, and dullness",
      "Combines internal homoeopathic care for lasting results",
      "Premium medical-grade products and equipment",
    ],
    conditions: [
      "Active Acne & Hormonal Breakouts",
      "Post-Acne Scarring & Textural Issues",
      "Hyperpigmentation & Melasma",
      "Photoaging & Sun Damage",
      "Dullness, Dehydration & Loss of Radiance",
      "Sensitive & Reactive Skin Conditions",
      "Uneven Skin Tone & Dark Spots",
    ],
    process: [
      {
        step: "Dermoscopic Skin Analysis",
        description:
          "A detailed clinical assessment of your skin's barrier, hydration, pigmentation, and sebaceous activity.",
      },
      {
        step: "Personalised Protocol Design",
        description:
          "Dr. Alfia designs a staged treatment plan â€” selecting the right procedure, peel depth, or hydration protocol for your skin.",
      },
      {
        step: "Treatment & Home Care",
        description:
          "In-clinic procedures are supported by a carefully curated home-care regimen for sustained results.",
      },
    ],
    faqs: [
      {
        question: "What is a HydraFacial and who is it suitable for?",
        answer:
          "HydraFacial is a non-invasive, multi-step facial treatment that cleanses, exfoliates, extracts, and hydrates. It is suitable for virtually all skin types and addresses multiple concerns simultaneously.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "This depends entirely on your skin concern. Some conditions (like deep pigmentation or scarring) require a series of sessions; others see significant results after a single visit. Dr. Alfia will advise during your consultation.",
      },
      {
        question: "Is there any downtime after aesthetic procedures?",
        answer:
          "Most procedures at NAS Clinic involve minimal to no downtime. Superficial peels may cause 2â€“3 days of mild flaking. Dr. Alfia will prepare you fully before any treatment.",
      },
    ],
    imageSrc: "/images/hero-clinic-placeholder.svg",
    imageAlt: "Clinical aesthetic skin treatment â€” NAS Clinic",
    href: "/skin-aesthetics",
  },

  "hair-care": {
    slug: "hair-care",
    category: "Hair & Scalp",
    title: "Hair & Scalp Care",
    description:
      "Advanced follicle diagnostics combined with constitutional nourishment and targeted scalp therapies for density and health.",
    fullDescription:
      "At NAS Clinic, hair and scalp care is approached from both the inside and outside. Dr. Alfia evaluates the internal constitutional causes of hair loss â€” including hormonal imbalances, nutritional deficiencies, and autoimmune triggers â€” while delivering targeted hair & scalp treatments that restore follicular vitality and scalp health.",
    highlights: [
      "OLT (Oxygen Laser Therapy)",
      "Hair Mesotherapy",
      "High Frequency Scalp Comb",
    ],
    benefits: [
      "Root-cause approach combining homoeopathy and hair & scalp",
      "Detailed scalp diagnostic analysis",
      "Addresses androgenetic, telogen effluvium, and alopecia areata",
      "Strengthens hair shaft and improves density",
      "Safe, chemical-free treatment protocols",
    ],
    conditions: [
      "Generalised Hair Thinning & Hair Fall",
      "Androgenetic Alopecia (Male & Female Pattern Baldness)",
      "Telogen Effluvium (Stress-Related Hair Loss)",
      "Alopecia Areata",
      "Dandruff & Scalp Seborrhoeic Dermatitis",
      "Scalp Psoriasis",
      "Post-Partum Hair Loss",
    ],
    process: [
      {
        step: "Scalp & Trichoscopic Diagnosis",
        description:
          "High-resolution scalp imaging to assess follicular density, miniaturisation pattern, and scalp skin health.",
      },
      {
        step: "Internal Constitutional Assessment",
        description:
          "Blood work review and constitutional case-taking to identify hormonal, nutritional, or immune root causes.",
      },
      {
        step: "Combined Treatment Protocol",
        description:
          "Individualised plan combining homoeopathic remedies, targeted scalp therapies, and nutritional guidance.",
      },
    ],
    faqs: [
      {
        question: "Can homoeopathy stop hair fall permanently?",
        answer:
          "Homoeopathy addresses the constitutional root cause of hair fall. When the trigger (hormonal, nutritional, or immune) is correctly identified and treated, the results can be long-lasting. Individual responses vary.",
      },
      {
        question: "How soon will I see results?",
        answer:
          "Most patients notice a reduction in hair fall within 6â€“10 weeks. Significant regrowth takes 3â€“6 months of consistent treatment depending on the underlying cause.",
      },
    ],
    imageSrc: "/images/hero-clinic-placeholder.svg",
    imageAlt: "Hair and scalp care treatment â€” NAS Clinic",
    href: "/hair-care",
  },
};
