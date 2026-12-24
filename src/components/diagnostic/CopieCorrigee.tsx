"use client";

import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import BookingForm from "@/components/pricing/BookingForm";
import { questions } from "@/lib/diagnostic-questions";
import { ecrireCopie, etat, infos, resumeCopie, titreCopie, trier, type Copie } from "@/lib/diagnostic";
import { styles } from "@/lib/diagnostic-profs";
import LigneCorrigee from "./LigneCorrigee";
import Partager from "./Partager";
import PremiereHeure from "./PremiereHeure";

const jauge = { acquis: "bg-sage", bloque: "bg-coral", pasVu: "border-2 border-ink/25" };

/** `parent` : la copie a été ouverte depuis le lien envoyé par l'élève. */
export default function CopieCorrigee({ copie, parent }: { copie: Copie; parent: boolean }) {
  const { classe, reponses } = copie;
  const qs = questions[classe];
  const tri = trier(qs, reponses);
  const style = styles[copie.style];
  const s = (n: number) => (n > 1 ? "s" : "");
  // « 2 notions acquises, 3 à reprendre » : le mot « notion » n'est dit qu'une fois, et jamais « 0 acquise ».
  const bilan = [
    { n: tri.acquis.length, mot: `acquise${s(tri.acquis.length)}` },
    { n: tri.bloque.length, mot: "à reprendre" },
    { n: tri.pasVu.length, mot: `pas encore vue${s(tri.pasVu.length)}` },
  ].filter((x) => x.n).map((x, i) => `${x.n} ${i ? "" : `notion${s(x.n)} `}${x.mot}`).join(", ");

  return (
    <>
      <section className="quadrillage bg-cream px-4 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 font-semibold text-coral-deep">
            {parent ? "La copie de votre enfant" : "Ta copie"}, {infos[classe].lieu}
          </p>
          <h1 className="mb-6 max-w-4xl font-display text-[2.35rem] font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:text-6xl">
            {titreCopie(tri)}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink/80">
            {bilan}. Une question par notion&nbsp;: c&apos;est un premier repérage, {parent ? "le prof le vérifie avec votre enfant" : "le prof le vérifie avec toi"} pendant la première heure.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-card">
            <div className="grid grid-cols-6 gap-1.5 border-b border-ink/10 p-4 sm:px-6" aria-hidden="true">
              {reponses.map((r, i) => (
                <span key={qs[i].theme} className={`h-2.5 rounded-full ${jauge[etat(r)]}`} />
              ))}
            </div>
            <ol>
              {qs.map((q, i) => (
                <LigneCorrigee key={q.theme} question={q} reponse={reponses[i]} delai={0.25 + (i % 3) * 0.4} />
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {parent ? (
              <Link href={`/diagnostic?pour=parent&niveau=${classe}`} className="btn-primary group">
                Estimer le rythme et le budget
                <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <>
                <Partager code={ecrireCopie(copie)} />
                <Link href="/diagnostic" className="inline-flex items-center gap-2 py-2 font-semibold text-ink/80 hover:text-ink">
                  <RotateCcw size={17} aria-hidden="true" /> Recommencer
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <PremiereHeure tri={tri} style={style} parent={parent} />

      <section id="reserver" className="bg-cream px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl">
            {parent ? "Réservez cette heure. Elle est offerte." : "Réserve cette heure. Elle est offerte."}
          </h2>
          <BookingForm
            vous={parent}
            defaults={{ niveau: infos[classe].form }}
            pieceJointe={{ label: "Le diagnostic est joint à la demande.", texte: resumeCopie(classe, tri, style.label) }}
          />
        </div>
      </section>
    </>
  );
}
