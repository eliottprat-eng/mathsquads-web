import Image from "next/image";
import { planHeure, type Tri } from "@/lib/diagnostic";
import type { styles } from "@/lib/diagnostic-profs";
import { shortSchool } from "@/lib/featured-profs";

const largeur: Record<number, string> = { 10: "lg:col-span-1", 20: "lg:col-span-2", 40: "lg:col-span-4" };

/** Le tableau bleu nuit : l'heure découpée à l'échelle, puis le prof qui explique comme l'élève préfère. */
export default function PremiereHeure({ tri, style, parent }: { tri: Tri; style: (typeof styles)[number]; parent: boolean }) {
  const { prof } = style;
  const prenom = prof.name.split(" ")[0];
  return (
    <section className="quadrillage-tableau bg-ink-900 px-4 py-20 text-white sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
          {parent ? "Sa première heure, minute par minute." : "Ta première heure, minute par minute."}
        </h2>
        <ol className="grid gap-x-4 lg:grid-cols-6">
          {planHeure(tri).map((e) => (
            <li key={e.de} className={`border-l-4 border-coral pb-8 pl-5 last:pb-0 lg:border-l-0 lg:border-t-4 lg:pb-0 lg:pl-0 lg:pt-5 ${largeur[e.a - e.de]}`}>
              <p className="font-hand text-3xl font-bold leading-none text-coral-light">{e.de} à {e.a} min</p>
              <p className="mt-2.5 max-w-sm text-lg leading-snug lg:pr-3">{e.quoi}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid items-center gap-7 border-t border-white/20 pt-12 sm:grid-cols-[11rem_1fr] sm:gap-10">
          <div className="relative aspect-[4/5] w-36 overflow-hidden rounded-2xl bg-ink-700 sm:w-auto">
            <Image src={prof.photo} alt={`${prof.name}, prof de maths MathSquads`} fill sizes="180px" className="object-cover" />
          </div>
          <div>
            <p className="mb-3 text-white/80">
              {parent ? "Votre enfant préfère qu'on lui explique" : "Tu préfères qu'on t'explique"} «&nbsp;{style.label.toLowerCase()}&nbsp;». {prenom} travaille comme ça&nbsp;:
            </p>
            <blockquote className="max-w-3xl font-display text-xl font-medium leading-[1.45] tracking-[-0.015em] sm:text-2xl">{prof.bio}</blockquote>
            <p className="mt-5 leading-relaxed text-white/80">
              <span className="font-semibold text-white">{prof.name}</span>, {shortSchool(prof)}. {parent ? "On vous confirme" : "On te confirme"} le prof au téléphone, selon ses disponibilités.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
