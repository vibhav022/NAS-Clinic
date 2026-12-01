/**
 * Set to true only after the clinic confirms launch offer pricing is active.
 */
export const SHOW_LAUNCH_OFFER_PRICES = false;

export interface WellnessPlan {
  id: string;
  group: "group" | "private";
  name: string;
  duration: string;
  sessions: string;
  summary: string;
  regularPrice: string;
  launchPrice: string;
  highlights: string[];
}

export const GROUP_YOGA_PLANS: WellnessPlan[] = [
  {
    id: "foundation",
    group: "group",
    name: "Foundation Program",
    duration: "3 Months",
    sessions: "36 Live Group Sessions",
    summary:
      "Structured 3-month integrative care for women beginning their thyroid wellness journey.",
    regularPrice: "₹15,000",
    launchPrice: "₹10,999",
    highlights: [
      "3 live group yoga sessions per week (12/month)",
      "Personalised homeopathic consultation & couriered medicines",
      "1-to-1 dietitian consultation & weekly diet follow-ups",
      "Daily WhatsApp support & lab test guidance",
    ],
  },
  {
    id: "transformation",
    group: "group",
    name: "Transformation Program",
    duration: "6 Months",
    sessions: "72 Live Group Sessions",
    summary:
      "Extended 6-month guided care for sustained routine building and long-term thyroid wellness.",
    regularPrice: "₹22,000",
    launchPrice: "₹19,999",
    highlights: [
      "3 live group yoga sessions per week (12/month)",
      "Continued homeopathic reviews & couriered medicines",
      "Ongoing diet chart adjustments & weekly tracking",
      "Daily WhatsApp support & progress monitoring",
    ],
  },
];

export const PRIVATE_YOGA_PLANS: WellnessPlan[] = [
  {
    id: "signature-personal",
    group: "private",
    name: "Signature Personal Wellness Program",
    duration: "1 Month",
    sessions: "12 Private One-to-One Sessions",
    summary:
      "Dedicated 1-month personalised track with private one-to-one guided yoga sessions.",
    regularPrice: "₹15,000",
    launchPrice: "₹11,999",
    highlights: [
      "12 private one-to-one online yoga sessions",
      "Personalised homeopathic consultation & couriered medicines",
      "1-to-1 dietitian consultation & tailored meal chart",
      "Daily WhatsApp support & lab test guidance",
    ],
  },
  {
    id: "elite-transformation",
    group: "private",
    name: "Elite Transformation Program",
    duration: "3 Months",
    sessions: "36 Private One-to-One Sessions",
    summary:
      "Comprehensive 3-month one-to-one wellness programme with fully individualised yoga pacing.",
    regularPrice: "₹39,999",
    launchPrice: "₹34,499",
    highlights: [
      "36 private one-to-one online yoga sessions",
      "Ongoing homeopathic care & couriered medicines",
      "Dedicated diet tracking & weekly dietitian check-ins",
      "Daily WhatsApp support & progress monitoring",
    ],
  },
];

export const WELLNESS_INSTAGRAM = {
  handle: "@nas_wellness_",
  url: "https://www.instagram.com/nas_wellness_/",
};
