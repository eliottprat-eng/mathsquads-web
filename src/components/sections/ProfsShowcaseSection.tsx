import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { showcaseProfs, shortSchool } from "@/lib/featured-profs";
import { stats } from "@/lib/stats";

export default function ProfsShowcaseSection() {
  return (
    <section id="profs" className="relative py-24 bg-cream overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="section-tag mb-4">Nos profs</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight mb-4">
              Tes futurs profs.
            </h2>
            <p className="text-lg text-ink/70">
              {stats.profsCount} profs issus d&apos;emlyon, de Mines Saint-Étienne, de l&apos;ESCP et de
              l&apos;EDHEC, choisis pour leur niveau en maths et leur façon d&apos;expliquer.
            </p>
          </div>
          <Link href="/profs" className="btn-secondary self-start md:self-auto flex-shrink-0 group">
            Voir tous les profs
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        <ul className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 sm:gap-5 sm:overflow-visible sm:pb-0">
          {showcaseProfs.map((prof) => (
            <li key={prof.name} className="flex-shrink-0 w-[62vw] sm:w-auto snap-start">
              <Link href="/profs" className="group block">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-cream-soft mb-3">
                  <Image
                    src={prof.photo}
                    alt={`${prof.name}, prof de maths MathSquads à ${prof.city}`}
                    fill
                    sizes="(min-width:1024px) 220px, (min-width:640px) 33vw, 62vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="font-display font-semibold text-ink leading-tight">{prof.name}</p>
                <p className="text-sm text-ink/60 mt-0.5">
                  {shortSchool(prof)} · {prof.city}
                </p>
                <p className="text-sm text-coral-deep font-medium mt-1">
                  {prof.coursesCount} cours donnés
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
