import { Suspense } from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Accueil from "@/components/diagnostic/Accueil";
import Diagnostic from "@/components/diagnostic/Diagnostic";
import { breadcrumbSchema } from "@/lib/structured-data";

const title = "Diagnostic de maths gratuit en 3 minutes";
const description =
  "Six questions de maths, du collège à la prépa, et une copie corrigée tout de suite : ce qui est acquis, ce qui bloque et le plan de la première heure de cours. Sans inscription.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/diagnostic" },
  openGraph: { title, description, url: "/diagnostic" },
  twitter: { title, description },
};

export default function DiagnosticPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Accueil", url: "/" }, { name: "Diagnostic", url: "/diagnostic" }])} />
      <Suspense fallback={<Accueil />}>
        <Diagnostic />
      </Suspense>
    </>
  );
}
