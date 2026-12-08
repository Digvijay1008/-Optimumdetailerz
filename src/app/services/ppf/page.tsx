import React from 'react';
import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { PpfHero } from '@/components/sections/services/ppf/PpfHero';
import { PpfProduct } from '@/components/sections/services/ppf/PpfProduct';
import { PpfBenefits } from '@/components/sections/services/ppf/PpfBenefits';
import { PpfCoverage } from '@/components/sections/services/ppf/PpfCoverage';
import { PpfProcess } from '@/components/sections/services/ppf/PpfProcess';
import { PpfGallery } from '@/components/sections/services/ppf/PpfGallery';
import { PpfCraft } from '@/components/sections/services/ppf/PpfCraft';
import { PpfLimitations } from '@/components/sections/services/ppf/PpfLimitations';
import { PpfFaq } from '@/components/sections/services/ppf/PpfFaq';
import { PpfRelated } from '@/components/sections/services/ppf/PpfRelated';
import { PpfFinalCta } from '@/components/sections/services/ppf/PpfFinalCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: "Paint Protection Film (PPF) in Mumbai | Optimum Detailerz",
  description: "Self-healing Paint Protection Film (PPF) in Mumbai using BASF RODIM TPU. Edge-tucked installation for stone chips, traffic scratches & monsoon protection.",
  alternates: {
    canonical: "/services/ppf",
  },
  openGraph: {
    title: "Paint Protection Film (PPF) in Mumbai | Optimum Detailerz",
    description: "Self-healing Paint Protection Film (PPF) in Mumbai using BASF RODIM TPU. Edge-tucked installation for stone chips, traffic scratches & monsoon protection.",
    url: "/services/ppf",
    images: [
      {
        url: "/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg",
        width: 1200,
        height: 800,
        alt: "Paint Protection Film (PPF) Installation in Mumbai — Optimum Detailerz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paint Protection Film (PPF) in Mumbai | Optimum Detailerz",
    description: "Self-healing BASF RODIM TPU Paint Protection Film installation in Chembur, Mumbai.",
    images: ["/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg"],
  },
};

export default function PpfPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-orange-brand/30 selection:text-orange-brand">
      <JsonLd
        data={[
          buildServiceSchema({
            name: "Paint Protection Film (PPF) Installation in Mumbai",
            serviceType: "Automotive Paint Protection Film (PPF)",
            description:
              "Precision self-healing BASF RODIM TPU Paint Protection Film installation in Chembur, Mumbai for stone chip, traffic abrasion, and UV defense.",
            path: "/services/ppf",
            image: "/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Paint Protection Film (PPF)", path: "/services/ppf" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PpfHero />
        <PpfBenefits />
        <PpfProduct />
        <PpfLimitations />
        <PpfProcess />
        <PpfCoverage />
        <PpfGallery />
        <PpfCraft />
        <PpfFaq />
        <PpfRelated />
        <PpfFinalCta />
      </main>
    </div>
  );
}
