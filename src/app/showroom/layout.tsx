import { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: "Mumbai Car Detailing & PPF Showroom | Optimum Detailerz",
  description: "Verified luxury car deliveries in Mumbai — Range Rover, Mercedes-Benz, BMW, Audi, MINI, MG & more protected at our Chembur studio.",
  alternates: {
    canonical: "/showroom",
  },
  openGraph: {
    title: "Mumbai Car Detailing & PPF Showroom | Optimum Detailerz",
    description: "Verified luxury car deliveries in Mumbai — Range Rover, Mercedes-Benz, BMW, Audi, MINI, MG & more protected at our Chembur studio.",
    url: "/showroom",
    images: [
      {
        url: "/assets/cars/porsche%20audi%20ferrari/porsche_audi_ferrari_19.jpg",
        width: 1200,
        height: 800,
        alt: "Mercedes-Maybach S-Class at Optimum Detailerz Chembur Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mumbai Car Detailing & PPF Showroom | Optimum Detailerz",
    description: "Verified luxury car deliveries in Mumbai protected at Optimum Detailerz, Chembur.",
    images: ["/assets/cars/porsche%20audi%20ferrari/porsche_audi_ferrari_19.jpg"],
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
