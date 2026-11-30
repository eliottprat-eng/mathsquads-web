import Image from "next/image";
import type { Prof } from "@/lib/profs";
import { shortSchool } from "@/lib/featured-profs";

// Mosaïque de 4 portraits pour l'en-tête des pages intérieures (remplace les
// photos d'illustration : on montre les vrais profs).
export default function ProfMosaic({ profs, note }: { profs: Prof[]; note?: string }) {
  return (
    <>
      {/* Mobile : bande compacte de visages */}
      <ul className={`md:hidden grid gap-2.5 -mt-4 ${profs.length <= 2 ? "grid-cols-3" : "grid-cols-4"}`}>
        {profs.slice(0, 4).map((p) => (
          <li key={p.name}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-cream-soft">
              <Image
                src={p.photo}
                alt={`${p.name}, prof de maths MathSquads à ${p.city}`}
                fill
                sizes="25vw"
                className="object-cover object-[center_25%]"
              />
            </div>
            <p className="mt-1 text-[0.7rem] font-semibold text-ink leading-tight">{p.name.split(" ")[0]}</p>
            <p className="text-[0.65rem] text-ink/60 leading-tight">{shortSchool(p).split(" ")[0]}</p>
          </li>
        ))}
      </ul>

    <div className="relative hidden md:block max-w-[460px] mx-auto">
      {note && (
        <p className="absolute -top-9 right-2 font-hand text-2xl text-coral-dark rotate-[-3deg]">{note}</p>
      )}
      <ul className="grid grid-cols-2 gap-4">
        {profs.slice(0, 4).map((p, i) => (
          <li key={p.name} className={i % 2 === 1 ? "translate-y-8" : ""}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream-soft shadow-card">
              <Image
                src={p.photo}
                alt={`${p.name}, prof de maths MathSquads à ${p.city}`}
                fill
                sizes="(min-width:1024px) 220px, 40vw"
                className="object-cover object-[center_25%]"
              />
            </div>
            <p className="mt-2 px-1 font-display font-semibold text-ink text-sm leading-tight">{p.name}</p>
            <p className="px-1 text-xs text-ink/60">
              {shortSchool(p)} · {p.city}
            </p>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
