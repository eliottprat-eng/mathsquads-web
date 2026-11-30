import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { homeFaqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/structured-data";
import Hero from "@/components/hero/Hero";
import SchoolLogosSection from "@/components/sections/SchoolLogosSection";
import DefinitionSection from "@/components/sections/DefinitionSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import ProfsShowcaseSection from "@/components/sections/ProfsShowcaseSection";
import ConstatSection from "@/components/sections/ConstatSection";
import ForWhoSection from "@/components/sections/ForWhoSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingHomepageSection from "@/components/sections/PricingHomepageSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import MobileStickyCTA from "@/components/ui/MobileStickyCTA";

export const metadata: Metadata = {
  title: {
    absolute: "MathSquads — Cours particuliers de maths à Lyon et en ligne",
  },
  description:
    "Cours particuliers de maths dès 20€/h avec des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille et Paris. 1ère heure offerte.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MathSquads — Cours particuliers de maths à Lyon et en ligne",
    description:
      "Cours particuliers de maths dès 20€/h avec des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille et Paris. 1ère heure offerte.",
    url: "/",
  },
  twitter: {
    title: "MathSquads — Cours particuliers de maths à Lyon et en ligne",
    description:
      "Cours particuliers de maths dès 20€/h avec des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille et Paris. 1ère heure offerte.",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* Ordre pensé pour un parent : qui sont les profs, comment ça marche,
          preuves, prix, questions. Chaque section n'apparaît qu'une fois. */}
      <Hero />
      <SchoolLogosSection />
      {/* Bloc définition citable (GEO), gardé dans le premier tiers de la page */}
      <DefinitionSection />
      <HowItWorksSection />
      <ProfsShowcaseSection />
      <ConstatSection />
      <ForWhoSection />
      <TestimonialsSection />
      <PricingHomepageSection />
      <FAQSection />
      <CTASection />

      {/* CTA sticky mobile */}
      <MobileStickyCTA />
    </>
  );
}
