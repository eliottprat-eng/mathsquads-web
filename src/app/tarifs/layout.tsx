import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pricingCatalogSchema } from "@/lib/structured-data";
import { pricing } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Tarifs cours particuliers de maths dès 20€/h",
  description:
    "Nos tarifs de cours particuliers de maths : dès 20€/h, sans abonnement ni frais cachés. Visio ou présentiel à Lyon, Lille, Paris et Colombes. Réservez votre 1ère heure offerte.",
  alternates: { canonical: "/tarifs" },
  openGraph: {
    title: "Tarifs cours particuliers de maths dès 20€/h",
    description:
      "Dès 20€/h, sans abonnement ni frais cachés. Visio ou présentiel à Lyon, Lille, Paris et Colombes. Réservez votre 1ère heure offerte.",
    url: "/tarifs",
  },
  twitter: {
    title: "Tarifs cours particuliers de maths dès 20€/h",
    description:
      "Dès 20€/h, sans abonnement ni frais cachés. Visio ou présentiel à Lyon, Lille, Paris et Colombes. Réservez votre 1ère heure offerte.",
  },
};

export default function TarifsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          pricingCatalogSchema(pricing),
          breadcrumbSchema([
            { name: "Accueil", url: "/" },
            { name: "Tarifs", url: "/tarifs" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
