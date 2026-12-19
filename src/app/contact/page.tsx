import React from 'react';
import { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo';
import { ContactView } from '@/components/contact/ContactView';

export const metadata: Metadata = {
  title: "Contact & Studio Directions | Optimum Detailerz Chembur, Mumbai",
  description:
    "Visit Optimum Detailerz in Chembur East, Mumbai or reach our detailing team on WhatsApp (+91 97 95 699 699) for PPF, ceramic coating, and paint correction consultations.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Studio Directions | Optimum Detailerz Mumbai",
    description:
      "Visit our Chembur East detailing studio or book a paint inspection consultation with Optimum Detailerz.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#090A0B] text-[#F7F7F5] selection:bg-[#D99036]/30 selection:text-[#D99036]">
      <JsonLd
        data={[
          buildWebPageSchema({
            type: "ContactPage",
            name: "Contact Optimum Detailerz — Chembur, Mumbai",
            description:
              "Studio address, directions, phone, email, and WhatsApp consultation desk for Optimum Detailerz in Chembur East, Mumbai.",
            path: "/contact",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow">
        <ContactView />
      </main>
    </div>
  );
}
