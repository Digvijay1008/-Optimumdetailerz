import React from 'react';
import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { CoatingsHero } from '@/components/sections/services/coatings/CoatingsHero';
import { CoatingsBenefits } from '@/components/sections/services/coatings/CoatingsBenefits';
import { CoatingsPreparation } from '@/components/sections/services/coatings/CoatingsPreparation';
import { CoatingsProcess } from '@/components/sections/services/coatings/CoatingsProcess';
import { CoatingsGallery } from '@/components/sections/services/coatings/CoatingsGallery';
import { CoatingsProduct } from '@/components/sections/services/coatings/CoatingsProduct';
import { CoatingsLimitations } from '@/components/sections/services/coatings/CoatingsLimitations';
import { CoatingsVsPpf } from '@/components/sections/services/coatings/CoatingsVsPpf';
import { CoatingsMaintenance } from '@/components/sections/services/coatings/CoatingsMaintenance';
import { CoatingsFinish } from '@/components/sections/services/coatings/CoatingsFinish';
import { CoatingsSelection } from '@/components/sections/services/coatings/CoatingsSelection';
import { CoatingsFaq } from '@/components/sections/services/coatings/CoatingsFaq';
import { CoatingsFinalCta } from '@/components/sections/services/coatings/CoatingsFinalCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: "Ceramic Coating in Mumbai | Paint Prep & Gloss — Optimum Detailerz",
  description: "Multi-stage paint correction and ceramic coating in Mumbai. Deep gloss, UV defense, and chemical resistance built for coastal humidity and monsoon driving.",
  alternates: {
    canonical: "/services/ceramic-coating",
  },
  openGraph: {
    title: "Ceramic Coating in Mumbai | Paint Prep & Gloss — Optimum Detailerz",
    description: "Multi-stage paint correction and ceramic coating in Mumbai. Deep gloss, UV defense, and chemical resistance built for coastal humidity and monsoon driving.",
    url: "/services/ceramic-coating",
    images: [
      {
        url: "/assets/cars/Mercedes%20Benz%20E220d/Mercedes_Benz_E220d_3.jpg",
        width: 1200,
        height: 800,
        alt: "Ceramic Coating in Mumbai — Optimum Detailerz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ceramic Coating in Mumbai | Paint Prep & Gloss — Optimum Detailerz",
    description: "Multi-stage paint correction and ceramic coating in Chembur, Mumbai.",
    images: ["/assets/cars/Mercedes%20Benz%20E220d/Mercedes_Benz_E220d_3.jpg"],
  },
};

export default function CeramicCoatingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-orange-brand/30 selection:text-orange-brand">
      <JsonLd
        data={[
          buildServiceSchema({
            name: "Ceramic Coating in Mumbai",
            serviceType: "Automotive Ceramic Coating",
            description:
              "Multi-stage paint correction followed by SiO2 ceramic coating in Chembur, Mumbai for hydrophobic protection, UV defense, and gloss retention.",
            path: "/services/ceramic-coating",
            image: "/assets/cars/Mercedes%20Benz%20E220d/Mercedes_Benz_E220d_3.jpg",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Ceramic Coating", path: "/services/ceramic-coating" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <CoatingsHero />
        <CoatingsBenefits />
        <CoatingsLimitations />
        <CoatingsPreparation />
        <CoatingsProduct />
        <CoatingsProcess />
        <CoatingsGallery />
        <CoatingsVsPpf />
        <CoatingsMaintenance />
        <CoatingsFinish />
        <CoatingsSelection />
        <CoatingsFaq />
        <CoatingsFinalCta />
      </main>
    </div>
  );
}
