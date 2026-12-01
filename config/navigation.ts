import type { FooterLinkItem, NavItem } from "@/types";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    isImplemented: true,
  },
  {
    label: "About Us",
    href: "/about",
    isImplemented: true,
  },
  {
    label: "Treatments",
    href: "/homoeopathy",
    isImplemented: true,
    children: [
      {
        label: "Homoeopathy",
        description: "Personalised constitutional and holistic care",
        href: "/homoeopathy",
        isImplemented: true,
      },
      {
        label: "Skin & Aesthetics",
        description: "Clinical skin & aesthetics, peels & rejuvenation",
        href: "/skin-aesthetics",
        isImplemented: true,
      },
      {
        label: "Hair & Scalp Care",
        description: "Targeted hair & scalp and scalp restoration",
        href: "/hair-care",
        isImplemented: true,
      },
    ],
  },
  {
    label: "Wellness",
    href: "/wellness",
    isImplemented: true,
  },
  {
    label: "AL Beauty",
    href: "/products",
    isImplemented: true,
  },
  {
    label: "Gallery",
    href: "/gallery",
    isImplemented: true,
  },
  {
    label: "Blogs",
    href: "/blogs",
    isImplemented: true,
  },
];

export const FOOTER_TREATMENT_LINKS: FooterLinkItem[] = [
  { label: "Homoeopathy", href: "/homoeopathy", isImplemented: true },
  { label: "Skin & Aesthetics", href: "/skin-aesthetics", isImplemented: true },
  { label: "Hair & Scalp Care", href: "/hair-care", isImplemented: true },
  { label: "Online Consultation", href: "/online-consultation", isImplemented: true },
];

export const FOOTER_WELLNESS_LINKS: FooterLinkItem[] = [
  { label: "Women's Wellness", href: "/wellness", isImplemented: true },
  { label: "AL Beauty", href: "/products", isImplemented: true },
  { label: "Gallery", href: "/gallery", isImplemented: true },
  { label: "Patient Reviews", href: "/reviews", isImplemented: true },
  { label: "Blogs", href: "/blogs", isImplemented: true },
  { label: "Contact", href: "/contact", isImplemented: true },
];

export const FOOTER_LEGAL_LINKS: FooterLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy", isImplemented: true },
  { label: "Terms & Conditions", href: "/terms", isImplemented: true },
];
