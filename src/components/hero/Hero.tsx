import Link from "next/link";
import { ArrowRight, Timer } from "lucide-react";
import CourbeInteractive from "./CourbeInteractive";
import HandUnderline from "@/components/ui/HandUnderline";
import { stats } from "@/lib/stats";

const preuves = [
  { valeur: `${stats.coursDonnesTexte}+`, label: "cours donnés" },
  { valeur: `${stats.profsCount}`, label: "profs de grandes écoles" },
  { valeur: `${stats.satisfactionMoyenne} %`, label: "d'élèves satisfaits" },
];

// Le hero est une vraie mini-leçon : on fait glisser un point, on comprend la dérivée.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream quadrillage">
      <div className="relative mx-auto grid max-w-[90rem] items-end gap-x-6 gap-y-10 px-5 pb-10 pt-28 sm:px-8 lg:min-h-[min(100svh,60rem)] lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1fr)] lg:px-12 lg:pb-0 lg:pt-24">
        <div className="relative z-10 lg:self-center lg:pb-8">
          <h1 className="mb-7 font-display text-[clamp(3rem,6.4vw,6.4rem)] font-bold leading-[1.03] tracking-[-0.045em] text-ink">
            Tu vas enfin <HandUnderline delay={0.5}>comprendre</HandUnderline> les maths.
          </h1>
          <p className="mb-8 max-w-[33rem] text-lg leading-relaxed text-ink/80 sm:text-xl">
            Cours particuliers de maths, du collège à la prépa, avec des profs issus des grandes
            écoles. À Lyon, Lille, Paris et en visio, dès {stats.prixDepart}&nbsp;€/h.
          </p>
          <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link href="#reserver" className="btn-primary group px-6 py-4 text-base sm:text-lg">
              Réserver ma 1ère heure offerte
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/diagnostic" className="font-semibold text-ink underline decoration-coral decoration-2 underline-offset-8 hover:text-coral-deep">
              Trouver ce qui me bloque
            </Link>
            <Link href="/diagnostic?pour=urgence" className="inline-flex items-center gap-2 font-semibold text-ink underline decoration-ink/30 decoration-2 underline-offset-8 hover:text-coral-deep hover:decoration-coral">
              <Timer size={18} aria-hidden="true" className="flex-shrink-0 text-coral-dark" />
              Contrôle dans moins de 48&nbsp;h&nbsp;?
            </Link>
          </div>
          <dl className="flex gap-x-8 gap-y-3 sm:gap-x-10">
            {preuves.map((p) => (
              <div key={p.label} className="flex max-w-[8.5rem] flex-col-reverse justify-end">
                <dt className="text-sm leading-snug text-ink/70">{p.label}</dt>
                <dd className="font-display text-2xl font-bold tabular-nums text-ink sm:text-3xl">{p.valeur}</dd>
              </div>
            ))}
          </dl>
        </div>
        <CourbeInteractive />
      </div>
    </section>
  );
}
