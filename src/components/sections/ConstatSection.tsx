"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { SectionLabel } from "@/components/ui/SectionLabel";

const stats = [
  {
    target: 21,
    suffix: " pts",
    label: "perdus par les élèves français en maths entre PISA 2018 et PISA 2022, la plus forte baisse jamais mesurée en France",
    source: "Source : OCDE, enquête PISA 2022",
    color: "#E1613E",
  },
  {
    target: 41,
    suffix: "%",
    label: "des élèves de terminale générale ne suivaient plus aucun enseignement de maths en 2021, contre moins de 10% avant la réforme du bac",
    source: "Source : DEPP, ministère de l'Éducation nationale",
    color: "#1B2A44",
  },
  {
    target: 2,
    suffix: " Md€",
    label: "dépensés chaque année en soutien scolaire en France, premier marché d'Europe, souvent sans garantie sur la qualité des profs",
    source: "Source : Xerfi, marché du soutien scolaire",
    color: "#C99A3E",
  },
];

export default function ConstatSection() {
  return (
    <section id="constat" className="relative py-24 overflow-hidden bg-ink text-white">
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="max-w-3xl mb-14">
          <SectionLabel label="Le constat" dark />
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight">
            Les maths en France : un vrai problème.
          </h2>
          <p className="mt-5 text-white/70 text-lg sm:text-xl">
            Sans méthode et sans le bon prof, la plupart des élèves avancent à l&apos;aveugle.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
          {stats.map((stat, i) => (
            <ScrollReveal key={i} delay={i * 0.12} className="py-8 md:py-2 md:px-8 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0">
              <div
                className="font-display font-bold leading-none mb-5"
                style={{ fontSize: "clamp(3rem, 5vw, 4rem)", color: stat.color === "#1B2A44" ? "#FFFFFF" : stat.color }}
              >
                <AnimatedCounter target={stat.target} suffix={stat.suffix} duration={1.8} />
              </div>
              <p className="text-white/80 leading-relaxed mb-4">{stat.label}</p>
              <p className="text-xs text-white/60">{stat.source}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
