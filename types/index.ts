export interface NavChildItem {
  label: string;
  description?: string;
  href: string;
  isImplemented: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  isImplemented: boolean;
  children?: NavChildItem[];
}

export interface FooterLinkItem {
  label: string;
  href: string;
  isImplemented: boolean;
}

export interface PlannedRoute {
  path: string;
  title: string;
  area: "public" | "admin";
  phase: 1 | 2 | 3;
  isImplemented: boolean;
  description: string;
}

export interface TreatmentCardData {
  slug: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface ProductCardData {
  slug: string;
  badge: string;
  name: string;
  description: string;
  brandLabel: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}
