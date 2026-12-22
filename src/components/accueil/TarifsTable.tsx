import Link from "next/link";
import { pricing } from "@/lib/pricing";

const niveaux = [
  { level: "Collège", nom: "Collège", detail: "De la 6ème au Brevet", href: "/college-lycee" },
  { level: "Lycée", nom: "Lycée", detail: "De la 2nde au Bac", href: "/college-lycee" },
  { level: "CPGE / Post-bac", nom: "Prépa et post-bac", detail: "Concours, licence, BTS", href: "/cpge-postbac" },
];
const villes = [
  { nom: "Lyon", href: "/cours-maths-lyon" },
  { nom: "Paris", href: "/cours-maths-paris" },
  { nom: "Lille", href: "/cours-maths-lille" },
  { nom: "Colombes", href: "/cours-maths-colombes" },
];
const formules = [pricing[2], pricing[0], pricing[1]];
const lien = "underline decoration-coral decoration-2 underline-offset-4 hover:text-coral-deep";

// Toute la grille d'un coup d'œil : le prix ne se cache pas derrière un formulaire.
export default function TarifsTable() {
  return (
    <section id="tarifs-apercu" className="bg-cream pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="mb-8 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">Tous les prix, à l&apos;heure.</h2>
        <table className="w-full border-collapse text-ink">
          <thead>
            <tr className="border-b-2 border-ink align-bottom text-sm sm:text-base">
              <td />
              {formules.map((f) => (
                <th key={f.place} scope="col" className="w-[19%] py-3 pl-3 text-right font-semibold leading-tight sm:w-[22%] sm:pr-3">
                  {f.courseMode === "online" ? "En visio" : f.place.replace("&", "et")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {niveaux.map((n) => (
              <tr key={n.level} className="border-b border-ink/15 transition-colors hover:bg-white">
                <th scope="row" className="py-5 text-left font-normal sm:pl-3">
                  <Link href={n.href} className="font-display text-lg font-bold leading-tight tracking-[-0.02em] hover:text-coral-deep sm:text-2xl">{n.nom}</Link>
                  <span className="mt-1 block text-sm text-ink/70">{n.detail}</span>
                </th>
                {formules.map((f) => (
                  <td key={f.place} className="py-5 pl-3 text-right font-display text-xl font-bold tabular-nums sm:pr-3 sm:text-3xl">
                    {f.tiers.find((t) => t.level === n.level)!.price}&nbsp;€
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <nav aria-label="Cours de maths par ville" className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-ink/80">
          <span>Le détail par ville :</span>
          {villes.map((v) => (
            <Link key={v.nom} href={v.href} className={lien}>{v.nom}</Link>
          ))}
          <Link href="/tarifs" className={lien}>La page tarifs</Link>
        </nav>
      </div>
    </section>
  );
}
