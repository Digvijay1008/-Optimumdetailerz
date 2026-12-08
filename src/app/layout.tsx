import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://optimumdetailerz.com"),
  title: "Optimum Detailerz Mumbai | Car Detailing, PPF & Ceramic Coating",
  description:
    "Precision car detailing, BASF RODIM PPF, ceramic coating, and multi-stage paint correction in Chembur East, Mumbai. Real studio work, zero hype.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Optimum Detailerz Mumbai | Car Detailing, PPF & Ceramic Coating",
    description:
      "Precision car detailing, BASF RODIM PPF, ceramic coating, and multi-stage paint correction in Chembur East, Mumbai.",
    url: "/",
    siteName: "Optimum Detailerz",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/cars/Rolls%20Royce%20to/Rolls_Royce_to_4.jpg",
        width: 1200,
        height: 800,
        alt: "Optimum Detailerz — Luxury Car Detailing & Paint Protection in Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Optimum Detailerz Mumbai | Car Detailing, PPF & Ceramic Coating",
    description:
      "Precision car detailing, BASF RODIM PPF, ceramic coating, and multi-stage paint correction in Chembur East, Mumbai.",
    images: ["/assets/cars/Rolls%20Royce%20to/Rolls_Royce_to_4.jpg"],
  },
};

import { ConsultationProvider } from "@/components/providers/ConsultationProvider";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildLocalBusinessSchema, buildWebSiteSchema } from "@/lib/seo";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="bg-obsidian text-soft-white font-body antialiased min-h-screen flex flex-col md:cursor-none">
        <JsonLd data={[buildWebSiteSchema(), buildLocalBusinessSchema()]} />
        <ConsultationProvider>
          <CustomCursor />
          {children}
          <Footer />
        </ConsultationProvider>
      </body>
    </html>
  );
}
