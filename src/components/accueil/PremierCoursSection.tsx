"use client";

import { useState } from "react";
import Image from "next/image";
import BookingForm from "@/components/pricing/BookingForm";
import Choix from "./Choix";
import { pricingByPlace } from "@/lib/pricing";
import { cities } from "@/lib/profs";
import { teamProfs } from "@/lib/featured-profs";
import { valider } from "@/lib/copie";

// `tarif` : libellé dans lib/pricing ; `form` : valeur attendue par le formulaire.
const niveaux = [
  { label: "Collège", tarif: "Collège", form: "Collège" },
  { label: "Lycée", tarif: "Lycée", form: "Lycée" },
  { label: "Prépa", tarif: "CPGE / Post-bac", form: "Prépa (CPGE)" },
  { label: "Post-bac", tarif: "CPGE / Post-bac", form: "Post-bac" },
];
const lieux = [
  { label: "En visio", grille: "Partout en France", ville: null },
  { label: "Lyon", grille: "Lyon & Lille", ville: "Lyon" },
  { label: "Lille", grille: "Lyon & Lille", ville: "Lille" },
  { label: "Paris", grille: "Paris", ville: "Paris" },
] as const;

const suite = [
  "On te rappelle sous 24 h pour comprendre où ça bloque.",
  "On te propose le prof qui te correspond.",
  "Ta première heure est offerte. Tu décides après.",
];

export default function PremierCoursSection() {
  const [n, setN] = useState(1);
  const [l, setL] = useState(0);
  const niveau = niveaux[n];
  const lieu = lieux[l];
  const prix = pricingByPlace(lieu.grille).tiers.find((t) => t.level === niveau.tarif)!.price;
  const profs = lieu.ville ? cities.find((c) => c.label === lieu.ville)!.profs : teamProfs;

  return (
    <section id="reserver" className="scroll-mt-16 bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="mb-12 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl lg:mb-16">
          Compose ton premier cours. Il est offert.
        </h2>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <Choix titre="Tu es en" options={niveaux.map((x) => x.label)} actif={n} choisir={(i) => { setN(i); valider("reserver"); }} />
            <Choix titre="Tu préfères un cours" options={lieux.map((x) => x.label)} actif={l} choisir={(i) => { setL(i); valider("reserver"); }} />

            <div aria-live="polite" className="mt-10 border-y border-ink/15 py-7">
              <p className="flex items-baseline justify-between gap-4 text-ink">
                <span className="text-lg">Ta première heure</span>
                <span className="font-display text-5xl font-bold tracking-[-0.04em] text-coral-dark">0&nbsp;€</span>
              </p>
              <p className="mt-3 flex items-baseline justify-between gap-4 text-ink">
                <span className="text-lg">Ensuite, sans abonnement</span>
                <span className="font-display text-3xl font-bold tabular-nums tracking-[-0.03em]">{prix}&nbsp;€/h</span>
              </p>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <div className="flex -space-x-3" aria-hidden="true">
                {profs.slice(0, 5).map((p) => (
                  <span key={p.name} className="relative h-12 w-12 overflow-hidden rounded-full bg-cream-soft ring-[3px] ring-cream">
                    <Image src={p.photo} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                ))}
              </div>
              <p className="leading-snug text-ink/80">
                <span className="font-semibold text-ink">{profs.length} profs</span>{" "}
                {lieu.ville ? `à ${lieu.ville}` : "dans l'équipe"}
              </p>
            </div>

            <ol className="mt-10 space-y-4">
              {suite.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 text-ink/85">
                  <span className="w-5 flex-shrink-0 font-hand text-3xl font-bold leading-none text-coral-dark">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <BookingForm
            defaults={{
              niveau: niveau.form,
              format: lieu.ville ? "Présentiel" : "Visio (partout en France)",
              ville: lieu.ville ?? "",
            }}
          />
        </div>
      </div>
    </section>
  );
}
