import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HandUnderline from "@/components/ui/HandUnderline";
import ProfMosaic from "@/components/profs/ProfMosaic";
import StepsSection from "@/components/sections/StepsSection";
import { TestimonialCard } from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";
import { profsByName } from "@/lib/featured-profs";
import { minPrice } from "@/lib/pricing";
import { testimonials } from "@/lib/testimonials";

const levels = [
  {
    name: "Collège",
    grades: "6ème à 3ème",
    price: minPrice("Collège"),
    topics: [
      "Fractions et calcul algébrique",
      "Géométrie plane et dans l'espace",
      "Statistiques et probabilités",
      "Fonctions et équations",
      "Préparation au Brevet",
    ],
    goal: "Consolider les bases, reprendre confiance, préparer le Brevet.",
    links: [],
  },
  {
    name: "Lycée",
    grades: "2nde à Terminale",
    price: minPrice("Lycée"),
    topics: [
      "Analyse : dérivées, intégrales, limites",
      "Suites numériques",
      "Probabilités et statistiques",
      "Spécialité maths et maths expertes",
      "Préparation au Bac",
    ],
    goal: "Maîtriser le programme et viser une très bonne note au Bac.",
    links: [
      { href: "/cours-maths-seconde", label: "Cours de maths en Seconde" },
      { href: "/cours-maths-premiere", label: "Cours de maths en Première" },
      { href: "/cours-maths-terminale", label: "Cours de maths en Terminale" },
    ],
  },
];

const method = [
  {
    title: "Diagnostic initial",
    text: "On identifie précisément tes lacunes et on construit un plan de travail personnalisé.",
  },
  {
    title: "Progression structurée",
    text: "Chaque notion est vue, revue et maîtrisée avant de passer à la suivante. Pas de survol.",
  },
  {
    title: "Entraînement ciblé",
    text: "Des exercices calibrés sur le format des examens (Brevet, Bac) pour être prêt le jour J.",
  },
];

// Témoignages de collégiens et lycéens, repris de la liste principale.
const levelTestimonials = testimonials.filter((t) => /3ème|Terminale|Lycée/i.test(t.grade)).slice(0, 2);

export default function CollegeLyceePage() {
  return (
    <>
      <PageHero
        eyebrow="Collège & Lycée"
        title={
          <>
            Du Brevet au Bac, <HandUnderline after=".">on t&apos;accompagne</HandUnderline>
          </>
        }
        lead={
          <p>
            Des cours particuliers adaptés à ton niveau, avec une méthode claire et des profs issus des
            grandes écoles qui s&apos;investissent vraiment. Dès {minPrice("Collège")}&nbsp;€/h, la 1ère heure
            est offerte.
          </p>
        }
        aside={
          <ProfMosaic
            profs={profsByName("Elisa Sergers", "Paul Prieur", "Héloïse Bourgoin", "Nolann Lagoutte")}
            note="ils sont passés par là"
          />
        }
      >
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <Link href="/tarifs#booking" className="btn-primary text-base group">
            Réserver ma 1ère heure gratuite
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/profs" className="btn-secondary text-base">
            Voir les profs
          </Link>
        </div>
      </PageHero>

      {/* Niveaux */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="section-tag mb-4">Programme</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight">
              Ce qu&apos;on travaille ensemble.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {levels.map((level) => (
              <article key={level.name} className="card p-7 sm:p-8 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="font-hand text-2xl text-coral-dark leading-none mb-2">{level.grades}</p>
                    <h3 className="font-display font-bold text-3xl text-ink">{level.name}</h3>
                  </div>
                  <p className="text-right">
                    <span className="block text-xs text-ink/60">dès</span>
                    <span className="font-display font-bold text-2xl text-ink">{level.price}&nbsp;€/h</span>
                  </p>
                </div>
                <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                  {level.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5 text-ink/80">
                      <Check size={16} className="text-sage mt-1 flex-shrink-0" aria-hidden="true" />
                      {topic}
                    </li>
                  ))}
                </ul>
                <p className="pt-5 border-t border-ink/10 text-ink/70">
                  <span className="font-semibold text-ink">Objectif : </span>
                  {level.goal}
                </p>
                {level.links.length > 0 && (
                  <ul className="mt-4 flex flex-col gap-1.5">
                    {level.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-coral-deep hover:underline">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <StepsSection eyebrow="Notre méthode" title="Une méthode, pas juste des exercices." steps={method} note="1ère heure offerte" />

      {/* Témoignages */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="section-tag mb-4">Témoignages</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight">
              Ils sont passés du doute au déclic.
            </h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {levelTestimonials.map((t) => (
              <li key={t.name}>
                <TestimonialCard t={t} delay={0} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
