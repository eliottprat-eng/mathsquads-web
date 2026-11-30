import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HandUnderline from "@/components/ui/HandUnderline";
import ProfMosaic from "@/components/profs/ProfMosaic";
import { TestimonialCard } from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";
import { profsByName } from "@/lib/featured-profs";
import { minPrice, pricing } from "@/lib/pricing";
import { testimonials } from "@/lib/testimonials";

const programs = [
  {
    name: "CPGE",
    sub: "Classes préparatoires",
    topics: [
      "Analyse : séries, intégrales, équations différentielles",
      "Algèbre linéaire et réduction",
      "Probabilités et variables aléatoires",
      "Géométrie dans l'espace",
      "Préparation aux khôlles et aux concours",
    ],
  },
  {
    name: "Licence & BUT",
    sub: "Bac+1 à Bac+3",
    topics: [
      "Analyse réelle et complexe",
      "Topologie et espaces métriques",
      "Algèbre : groupes, anneaux",
      "Probabilités et statistiques avancées",
      "Mathématiques financières",
    ],
  },
  {
    name: "BTS & IUT",
    sub: "Voie technologique",
    topics: [
      "Mathématiques appliquées",
      "Statistiques descriptives et inférentielles",
      "Analyse numérique",
      "Suites et fonctions",
      "Préparation aux examens de BTS",
    ],
  },
];

const strengths = [
  "Méthode concours : rigueur de raisonnement, gestion du temps",
  "Démonstrations solides, pas de raccourcis",
  "Disponibles par message entre les séances",
  "Suivi des progrès et ajustement de la stratégie",
];

const prepaTestimonial = testimonials.find((t) => /prépa/i.test(t.grade));
const cpgePrices = pricing.map((f) => ({
  place: f.place,
  price: f.tiers.find((t) => t.level === "CPGE / Post-bac")!.price,
}));

export default function CPGEPostBacPage() {
  return (
    <>
      <PageHero
        eyebrow="CPGE & Post-bac"
        title={
          <>
            Viser les <HandUnderline>concours</HandUnderline> les plus exigeants.
          </>
        }
        lead={
          <p>
            Prépa, licence, BUT ou BTS : des profs issus des grandes écoles d&apos;ingénieurs et de commerce,
            qui connaissent l&apos;exigence des concours de l&apos;intérieur. Dès {minPrice("CPGE / Post-bac")}&nbsp;€/h.
          </p>
        }
        aside={
          <ProfMosaic
            profs={profsByName("Raphaël Soeung", "Eliott Prat", "Marin Delzoppo", "Raphaël Bismuth")}
            note="ingé & école de commerce"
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

      {/* Programmes */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="section-tag mb-4">Programmes</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight">
              Ce qu&apos;on couvre après le bac.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {programs.map((prog) => (
              <article key={prog.name} className="card p-7 h-full">
                <p className="font-hand text-2xl text-coral-dark leading-none mb-2">{prog.sub}</p>
                <h3 className="font-display font-bold text-2xl text-ink mb-5">{prog.name}</h3>
                <ul className="flex flex-col gap-2.5">
                  {prog.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5 text-sm text-ink/80">
                      <Check size={15} className="text-sage mt-1 flex-shrink-0" aria-hidden="true" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Avantage */}
      <section className="py-20 bg-cream-soft">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="section-tag mb-4">Notre avantage</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight mb-6">
              Des profs qui connaissent la prépa de l&apos;intérieur.
            </h2>
            <p className="text-ink/75 leading-relaxed mb-6">
              Nos profs sont issus des grandes écoles d&apos;ingénieurs et de commerce, comme Mines
              Saint-Étienne et emlyon. Ils ont traversé les mêmes khôlles, les mêmes concours, les mêmes
              nuits à réviser. Ils savent ce qui fonctionne vraiment.
            </p>
            <ul className="flex flex-col gap-3">
              {strengths.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-ink/80">
                  <Check size={16} className="text-sage mt-1 flex-shrink-0" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            {prepaTestimonial && <TestimonialCard t={prepaTestimonial} delay={0} />}
            <div className="card p-6">
              <h3 className="font-display font-bold text-lg text-ink mb-4">Tarifs CPGE & post-bac</h3>
              <dl className="divide-y divide-ink/10">
                {cpgePrices.map((p) => (
                  <div key={p.place} className="flex items-center justify-between py-2.5">
                    <dt className="text-ink/75">{p.place}</dt>
                    <dd className="font-display font-bold text-lg text-ink">{p.price}&nbsp;€/h</dd>
                  </div>
                ))}
              </dl>
              <Link href="/tarifs#booking" className="btn-primary w-full mt-5 text-sm group">
                Réserver ma 1ère heure gratuite
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
