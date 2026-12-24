import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { classes } from "@/lib/diagnostic-questions";
import { infos } from "@/lib/diagnostic";

const portes = [
  { href: "/diagnostic?pour=urgence", titre: "J'ai un contrôle dans moins de 48 h", texte: "Le temps qu'il te reste, et quoi en faire." },
  { href: "/diagnostic?pour=parent", titre: "Je suis parent", texte: "Combien de séances, à quel rythme, pour quel budget." },
];

/** Les trois entrées du diagnostic. Le premier clic lance déjà la première question. */
export default function Entree({ corail = false }: { corail?: boolean }) {
  const classe = corail
    ? "bg-white text-coral-deep hover:bg-ink hover:text-white"
    : "bg-ink text-white hover:bg-coral-dark";
  return (
    <div>
      <p id="choix-classe" className="mb-4 font-display text-xl font-semibold">Je suis en</p>
      <ul aria-labelledby="choix-classe" className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
        {classes.map((c) => (
          <li key={c} className="last:col-span-2">
            <Link href={`/diagnostic?pour=eleve&niveau=${c}`} className={`block rounded-xl px-5 py-3.5 text-center font-semibold transition-colors ${classe}`}>
              {infos[c].label}
            </Link>
          </li>
        ))}
      </ul>
      <ul className={`mt-9 border-t ${corail ? "border-white/40" : "border-ink/20"}`}>
        {portes.map((p) => (
          <li key={p.href} className={`border-b ${corail ? "border-white/40" : "border-ink/20"}`}>
            <Link href={p.href} className="group flex items-center justify-between gap-5 py-5">
              <span>
                <span className="block font-display text-lg font-semibold leading-snug sm:text-xl">{p.titre}</span>
                <span className={`mt-0.5 block text-base leading-snug ${corail ? "text-white" : "text-ink/70"}`}>{p.texte}</span>
              </span>
              <ArrowRight size={22} aria-hidden="true" className="flex-shrink-0 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
