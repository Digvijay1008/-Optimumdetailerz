import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ServicesHero } from '@/components/sections/services/ServicesHero';
import { ServiceIndex } from '@/components/sections/services/ServiceIndex';
import { ServiceDeepDive } from '@/components/sections/services/ServiceDeepDive';
import { DecisionSection } from '@/components/sections/services/DecisionSection';
import { ComparisonSection } from '@/components/sections/services/ComparisonSection';
import { RealWorkSection } from '@/components/sections/services/RealWorkSection';
import { TransparencyBridge } from '@/components/sections/services/TransparencyBridge';
import { ServicesFinalCta } from '@/components/sections/services/ServicesFinalCta';

import { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: "PPF, Ceramic & Detailing Services Mumbai | Optimum Detailerz",
  description: "Compare Paint Protection Film (PPF), Ceramic Coating, Multi-Stage Paint Correction, and Restoration Detailing in Mumbai. Honest guidance on what each protects.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "PPF, Ceramic & Detailing Services Mumbai | Optimum Detailerz",
    description: "Compare Paint Protection Film (PPF), Ceramic Coating, Multi-Stage Paint Correction, and Restoration Detailing in Mumbai.",
    url: "/services",
    images: [
      {
        url: "/assets/cars/Toyota%20Fortuner/Toyota_Fortuner_3.jpg",
        width: 1200,
        height: 800,
        alt: "Optimum Detailerz — PPF, Ceramic Coating & Paint Correction in Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PPF, Ceramic & Detailing Services Mumbai | Optimum Detailerz",
    description: "Compare Paint Protection Film (PPF), Ceramic Coating, Paint Correction, and Detailing in Mumbai.",
    images: ["/assets/cars/Toyota%20Fortuner/Toyota_Fortuner_3.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-orange-brand/30 selection:text-orange-brand">
      <JsonLd
        data={[
          buildWebPageSchema({
            name: "PPF, Ceramic & Detailing Services in Mumbai",
            description:
              "Decision guide comparing Paint Protection Film (PPF), Ceramic Coating, Paint Correction, and Restoration Detailing in Mumbai.",
            path: "/services",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <Navbar />

      <main>
        <ServicesHero />
        
        <ServiceIndex />

        {/* 01: PPF */}
        <ServiceDeepDive 
          id="01"
          anchor="ppf"
          title="Paint Protection Film"
          subtitle="Physical protection for the paintwork you want to preserve."
          description="A self-healing, virtually invisible urethane film that acts as a sacrificial barrier against rock chips, scratches, and physical abrasion. We utilize BASF RODIM R3 Pro and R-Star systems for unmatched optical clarity and longevity."
          bestFor={[
            'New vehicles seeking factory finish preservation',
            'Highway-driven and track cars',
            'Performance and premium vehicles'
          ]}
          helpsWith={[
            'Physical impact and scratch defense',
            'Swirl mark prevention during washing',
            'Preserving original paint value'
          ]}
          doesntDo={[
            'It will not make the car completely bulletproof or scratch-proof against severe impacts.',
            'It does not magically clean itself (though it is easier to wash).'
          ]}
          image="/assets/cars/Toyota Fortuner/Toyota_Fortuner_3.jpg"
          align="left"
          href="/services/ppf"
          linkText="Explore Paint Protection Film"
        />

        {/* 02: Ceramic Coatings */}
        <ServiceDeepDive 
          id="02"
          anchor="coatings"
          title="Ceramic / Graphene Protection"
          subtitle="Unmatched gloss. Superior maintenance."
          description="A semi-permanent liquid polymer that bonds to the paint on a molecular level. It creates an intensely glossy, hydrophobic surface that repels water, dirt, and environmental contaminants. We use DE+ Graphene+ 10H and ONYX coatings."
          bestFor={[
            'Vehicles needing easier maintenance',
            'Owners looking for extreme, mirror-like gloss',
            'Protection against UV oxidation and bird droppings'
          ]}
          helpsWith={[
            'Chemical resistance and UV protection',
            'Extreme hydrophobicity (water beading)',
            'Amplifying paint depth and clarity'
          ]}
          doesntDo={[
            'It will NOT protect against rock chips, key scratches, or physical dents.',
            'It is not a substitute for washing the vehicle properly.'
          ]}
          image="/assets/cars/Range Rover Autobiography/Range_Rover_Autobiography_4.jpg"
          align="right"
          href="/services/ceramic-coating"
          linkText="Explore Ceramic Coatings"
        />

        {/* 03: Paint Correction */}
        <ServiceDeepDive 
          id="03"
          anchor="paint-correction"
          title="Paint Correction"
          subtitle="Restore clarity before you protect it."
          description="Multi-stage machine polishing designed to safely remove micro-scratches, swirl marks, holograms, and oxidation from the clear coat. We don't use fillers to hide defects; we level the clear coat to permanently restore true depth."
          bestFor={[
            'Older vehicles with dull, faded paint',
            'Cars with heavy swirl marks from poor washing',
            'Preparation before applying ceramic or PPF'
          ]}
          helpsWith={[
            'Permanent removal of swirl marks and light scratches',
            'Restoring original factory gloss and clarity',
            'Maximizing the bond for protective coatings'
          ]}
          doesntDo={[
            'It cannot fix deep scratches that have penetrated the base color or primer.',
            'It does not add physical protection on its own.'
          ]}
          image="/assets/cars/Audi Q8/Audi_Q8_1.webp"
          align="left"
          consultationId="Correction"
        />

        {/* 04: Detailing */}
        <ServiceDeepDive 
          id="04"
          anchor="detailing"
          title="Detailing / Restoration"
          subtitle="Meticulous care for every surface."
          description="Beyond the exterior paint. We perform deep interior rejuvenation, leather conditioning, engine bay detailing, and meticulous cleaning of every intricate surface. This is detailing in its purest form."
          bestFor={[
            'Cars needing an annual deep clean',
            'Interior stains, odors, or neglected leather',
            'Engine bays and intricate wheel barrels'
          ]}
          helpsWith={[
            'Deep extraction of dirt and grime',
            'Restoring a factory-fresh interior feel',
            'Safely degreasing sensitive components'
          ]}
          doesntDo={[
            'It does not repair torn leather, broken plastics, or permanent interior damage.'
          ]}
          image="/assets/cars/Mercedes Benz E220d/Mercedes_Benz_E220d_1.jpg"
          align="right"
          consultationId="Detailing"
        />

        <DecisionSection />
        
        <ComparisonSection />

        <RealWorkSection />

        <TransparencyBridge />

        <ServicesFinalCta />

      </main>
    </div>
  );
}
