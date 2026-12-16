import type { Metadata } from "next";
import { DM_Sans, Manrope, Playfair_Display } from "next/font/google";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  buildClinicJsonLd,
  getSiteUrl,
  isPreviewDeployment,
} from "@/lib/seo";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const previewMode = isPreviewDeployment();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  title: {
    default: "NAS Clinic | Homoeopathy & Aesthetics in Coimbatore",
    template: `%s | ${CLINIC_CONFIG.brand.shortName} Clinic`,
  },
  description:
    "Discover personalised homoeopathy consultations, modern aesthetic treatments, hair & scalp care, and holistic wellness led by Dr. Alfia N in R.S. Puram, Coimbatore.",
  openGraph: {
    title: "NAS Clinic | Homoeopathy & Aesthetics in Coimbatore",
    description:
      "Holistic Healing Meets Modern Aesthetics. Personalised homoeopathy, clinical skin & aesthetics, and wellness care in R.S. Puram, Coimbatore.",
    type: "website",
    locale: "en_IN",
    siteName: CLINIC_CONFIG.brand.name,
    images: [
      {
        url: "/images/dr-alfia-hero.webp",
        alt: `${CLINIC_CONFIG.doctor.name} at ${CLINIC_CONFIG.brand.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NAS Clinic | Homoeopathy & Aesthetics in Coimbatore",
    description:
      "Personalised homoeopathy, clinical skin & aesthetics, and holistic wellness in R.S. Puram, Coimbatore.",
    images: ["/images/dr-alfia-hero.webp"],
  },
  robots: previewMode
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${manrope.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--color-surface-ivory)] text-[var(--color-charcoal)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildClinicJsonLd()),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
