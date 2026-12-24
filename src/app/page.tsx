import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { homeFaqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/structured-data";
import Hero from "@/components/hero/Hero";
import SchoolLogosSection from "@/components/sections/SchoolLogosSection";
import DeclicSection from "@/components/accueil/DeclicSection";
import DefinitionSection from "@/components/sections/DefinitionSection";
import ProfsSection from "@/components/accueil/ProfsSection";
import ResultatsSection from "@/components/accueil/ResultatsSection";
import DiagnosticSection from "@/components/accueil/DiagnosticSection";
import PremierCoursSection from "@/components/accueil/PremierCoursSection";
import TarifsTable from "@/components/accueil/TarifsTable";
import CopieNote from "@/components/accueil/CopieNote";
import FAQSection from "@/components/sections/FAQSection";
import MobileStickyCTA from "@/components/ui/MobileStickyCTA";

export const metadata: Metadata = {
  title: {
    absolute: "MathSquads — Cours particuliers de maths à Lyon et en ligne",
  },
  description:
    "Cours particuliers de maths dès 20€/h avec des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille, Paris et Colombes. 1ère heure offerte.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MathSquads — Cours particuliers de maths à Lyon et en ligne",
    description:
      "Cours particuliers de maths dès 20€/h avec des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille, Paris et Colombes. 1ère heure offerte.",
    url: "/",
  },
  twitter: {
    title: "MathSquads — Cours particuliers de maths à Lyon et en ligne",
    description:
      "Cours particuliers de maths dès 20€/h avec des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille, Paris et Colombes. 1ère heure offerte.",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* La page est un cours : on comprend une notion, on découvre qui explique
          comme ça, on voit les résultats, on se teste, puis on réserve. */}
      <Hero />
      <SchoolLogosSection />
      <DeclicSection />
      {/* Bloc définition citable (GEO), gardé dans le premier tiers du HTML */}
      <DefinitionSection />
      <ProfsSection />
      <ResultatsSection />
      <DiagnosticSection />
      <PremierCoursSection />
      <TarifsTable />
      <FAQSection bg="bg-cream-soft" large />

      <CopieNote />
      <MobileStickyCTA />
    </>
  );
}
