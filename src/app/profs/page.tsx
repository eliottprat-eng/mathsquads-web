import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProfCard from "@/components/profs/ProfCard";
import PageHero from "@/components/ui/PageHero";
import HandUnderline from "@/components/ui/HandUnderline";
import AvatarStack from "@/components/ui/AvatarStack";
import SchoolLogosSection from "@/components/sections/SchoolLogosSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import CTASection from "@/components/sections/CTASection";
import { cities } from "@/lib/profs";
import { stats } from "@/lib/stats";
import { teamSchools } from "@/lib/featured-profs";

const facts = [
  { value: `${stats.profsCount}`, label: "profs, choisis un par un" },
  { value: `${teamSchools.length}`, label: "grandes écoles d'ingénieurs et de commerce" },
  { value: `${stats.coursDonnesTexte}+`, label: "cours donnés" },
  { value: `${stats.satisfactionMoyenne} %`, label: "d'élèves satisfaits" },
];

const slug = (city: string) => city.toLowerCase();

export default function ProfsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos profs"
        title={
          <>
            Des profs issus des <HandUnderline>grandes écoles</HandUnderline> d&apos;ingénieurs et de commerce.
          </>
        }
        lead={
          <p>
            emlyon, Mines Saint-Étienne, ESCP, EDHEC : chaque prof MathSquads est choisi pour son niveau
            en maths et sa façon d&apos;expliquer. Tu peux changer de prof à tout moment.
          </p>
        }
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-10">
          <Link href="/tarifs#booking" className="btn-primary text-base group self-start">
            Réserver ma 1ère heure gratuite
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <AvatarStack size={40} />
        </div>

        <nav aria-label="Profs par ville" className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-ink/60 mr-1">Aller à :</span>
          {cities.map((c) => (
            <a
              key={c.label}
              href={`#${slug(c.label)}`}
              className="px-3 py-1.5 rounded-full border border-ink/15 text-ink font-medium hover:border-coral hover:text-coral-deep transition-colors"
            >
              {c.label} · {c.profs.length}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* Chiffres clés */}
      <section aria-label="L'équipe en chiffres" className="bg-cream">
        <dl className="max-w-6xl mx-auto px-5 sm:px-8 pb-14 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
          {facts.map((f) => (
            <div key={f.label} className="border-l-2 border-coral/40 pl-4">
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display font-bold text-3xl sm:text-4xl text-ink leading-none">{f.value}</dd>
              <dd className="text-sm text-ink/70 mt-2 leading-snug">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <SchoolLogosSection />

      {/* Fiches par ville */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
          {cities.map(({ label, profs }) => (
            <div key={label} id={slug(label)} className="scroll-mt-28">
              <div className="flex items-end justify-between gap-4 mb-8 border-b border-ink/10 pb-4">
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">{label}.</h2>
                <p className="font-hand text-2xl text-coral-dark">
                  {profs.length} prof{profs.length > 1 ? "s" : ""}
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {profs.map((prof) => (
                  <ProfCard key={prof.name} {...prof} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <HowItWorksSection />
      <CTASection />
    </>
  );
}
