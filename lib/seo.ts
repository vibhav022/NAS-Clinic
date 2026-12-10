import type { Metadata } from "next";
import { CLINIC_CONFIG } from "@/config/clinic";

export const DEFAULT_PRODUCTION_URL = "https://nasclinic.online";

function isDisallowedHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host.endsWith(".trycloudflare.com") ||
    host.endsWith(".local")
  );
}

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.SITE_URL?.trim() ||
    "";

  if (!raw) {
    return DEFAULT_PRODUCTION_URL;
  }

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" || isDisallowedHost(parsed.hostname)) {
      return DEFAULT_PRODUCTION_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_PRODUCTION_URL;
  }
}

export function isPreviewDeployment(): boolean {
  return (
    process.env.VERCEL_ENV === "preview" ||
    process.env.NEXT_PUBLIC_NOINDEX === "true"
  );
}

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/dr-alfia-hero.png",
  imageAlt = `${CLINIC_CONFIG.brand.name} — ${CLINIC_CONFIG.location.shortAddress}`,
  type = "website",
  noIndex = false,
}: BuildPageMetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const shouldNoIndex = noIndex || isPreviewDeployment();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: CLINIC_CONFIG.brand.name,
      locale: "en_IN",
      type,
      images: [
        {
          url: image,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(shouldNoIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}

export function buildClinicJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: CLINIC_CONFIG.brand.name,
    alternateName: "NAS Clinic",
    description:
      "Physician-led classical homoeopathy, clinical skin & aesthetic treatments, hair & scalp care, and women's wellness in R.S. Puram, Coimbatore.",
    url: siteUrl,
    logo: `${siteUrl}/images/dr-alfia-hero.png`,
    image: `${siteUrl}/images/clinic-building.jpg`,
    telephone: "+91-9361973647",
    email: CLINIC_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "First Floor, 124-A, Sir Shanmugam Road, R.S. Puram",
      addressLocality: CLINIC_CONFIG.location.city,
      addressRegion: CLINIC_CONFIG.location.state,
      postalCode: CLINIC_CONFIG.location.pincode,
      addressCountry: "IN",
    },
    medicalSpecialty: [
      "Homeopathy",
      "Dermatology",
      "Aesthetic Medicine",
    ],
    founder: {
      "@type": "Physician",
      name: CLINIC_CONFIG.doctor.name,
      jobTitle: CLINIC_CONFIG.doctor.role,
    },
    sameAs: [CLINIC_CONFIG.contact.instagramUrl],
  };
}

