import { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: "Mumbai Car Detailing & PPF Showroom | Optimum Detailerz",
  description: "Verified luxury car deliveries in Mumbai — Rolls-Royce, Range Rover, Mercedes-Benz, BMW, Audi, MINI & MG protected at our Chembur studio.",
  alternates: {
    canonical: "/showroom",
  },
  openGraph: {
    title: "Mumbai Car Detailing & PPF Showroom | Optimum Detailerz",
    description: "Verified luxury car deliveries in Mumbai — Rolls-Royce, Range Rover, Mercedes-Benz, BMW, Audi, MINI & MG protected at our Chembur studio.",
    url: "/showroom",
    images: [
      {
        url: "/assets/cars/Rolls%20Royce%20to/Rolls_Royce_to_4.jpg",
        width: 1200,
        height: 800,
        alt: "Optimum Detailerz Mumbai Showroom — Verified Studio Deliveries",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mumbai Car Detailing & PPF Showroom | Optimum Detailerz",
    description: "Verified luxury car deliveries in Mumbai protected at Optimum Detailerz, Chembur.",
    images: ["/assets/cars/Rolls%20Royce%20to/Rolls_Royce_to_4.jpg"],
  },
};

export default function ShowroomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            type: "CollectionPage",
            name: "Optimum Detailerz Mumbai Showroom",
            description:
              "Verified portfolio of luxury vehicles detailed, corrected, ceramic-coated, and PPF-protected at Optimum Detailerz in Chembur, Mumbai.",
            path: "/showroom",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Showroom", path: "/showroom" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
