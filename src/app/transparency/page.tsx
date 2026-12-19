import React from 'react';
import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo';
import { TransparencyView } from '@/components/transparency/TransparencyView';

export const metadata: Metadata = {
  title: "The Detailer's Truth | Honest Car Care — Optimum Detailerz",
  description:
    "Before you buy PPF or ceramic coating in Mumbai, learn what coatings cannot do, why paint prep matters, and how to spot inflated warranty claims.",
  alternates: {
    canonical: "/transparency",
  },
  openGraph: {
    title: "The Detailer's Truth | Honest Car Care — Optimum Detailerz",
    description:
      "Before you buy PPF or ceramic coating in Mumbai, learn what coatings cannot do, why paint prep matters, and how to spot inflated warranty claims.",
    url: "/transparency",
    images: [
      {
        url: "/assets/cars/volkswagen%20rangerover/volkswagen_rangerover_2.jpg",
        width: 1200,
        height: 800,
        alt: "Optimum Detailerz technicians polishing a vehicle in the Chembur studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Detailer's Truth | Honest PPF & Ceramic Guide — Optimum Detailerz",
    description: "Honest guide to PPF, ceramic coatings, and paint preparation in Mumbai.",
    images: ["/assets/cars/volkswagen%20rangerover/volkswagen_rangerover_2.jpg"],
  },
};

export default function TransparencyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#090A0B] text-[#F7F7F5] selection:bg-[#D99036]/30 selection:text-[#D99036]">
      <JsonLd
        data={[
          buildWebPageSchema({
            name: "The Detailer's Truth — Protection Transparency Guide",
            description:
              "Editorial guide on realistic PPF and ceramic coating expectations, paint preparation, and spotting inflated detailing claims in Mumbai.",
            path: "/transparency",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "The Detailer's Truth", path: "/transparency" },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow">
        <TransparencyView />
      </main>
    </div>
  );
}
