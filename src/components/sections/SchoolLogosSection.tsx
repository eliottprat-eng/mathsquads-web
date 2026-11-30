import { teamSchools } from "@/lib/featured-profs";

// Bandeau des écoles. N'affiche que les écoles réellement représentées dans
// l'équipe (dérivées de profs.ts) : afficher HEC ou l'ESSEC sans prof qui en
// vienne serait une allégation trompeuse.
const logoHeights: Record<string, number> = { emlyon: 54, mines: 52, escp: 40, edhec: 34 };

export default function SchoolLogosSection() {
  return (
    <section aria-label="Écoles de nos profs" className="border-y border-ink/10 bg-white/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col lg:flex-row items-center gap-6 lg:gap-12">
        <p className="text-sm font-semibold text-ink/70 text-center lg:text-left lg:max-w-[13rem] leading-snug">
          Nos profs viennent des grandes écoles d&apos;ingénieurs et de commerce
        </p>
        <ul className="flex flex-1 flex-wrap items-center justify-center lg:justify-between gap-x-12 gap-y-6">
          {teamSchools.map((school) => (
            <li key={school.key}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={school.src}
                alt={school.alt}
                height={logoHeights[school.key] ?? 40}
                style={{ height: logoHeights[school.key] ?? 40, width: "auto" }}
                className="grayscale opacity-70 transition-opacity hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
