import type { Metadata } from "next";
import { DM_Sans, Manrope, Playfair_Display } from "next/font/google";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CLINIC_CONFIG } from "@/config/clinic";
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

export const metadata: Metadata = {
  title: {
    default: `${CLINIC_CONFIG.brand.name} | ${CLINIC_CONFIG.location.shortAddress}`,
    template: `%s | ${CLINIC_CONFIG.brand.shortName} Clinic`,
  },
  description:
    "Discover personalised homoeopathy consultations, modern aesthetic treatments, and holistic wellness care led by Dr. Alfia in R.S. Puram, Coimbatore.",
  openGraph: {
    title: CLINIC_CONFIG.brand.name,
    description:
      "Holistic Healing Meets Modern Aesthetics. Personalised homoeopathy, clinical skin & aesthetics, and wellness care in R.S. Puram, Coimbatore.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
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
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
