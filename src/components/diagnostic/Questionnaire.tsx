"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { track } from "@vercel/analytics";
import { ordreChoix, questions, type Classe } from "@/lib/diagnostic-questions";
import { ecrireCopie, infos, type Reponse } from "@/lib/diagnostic";
import { styles } from "@/lib/diagnostic-profs";
import { valider } from "@/lib/copie";
import Stylo from "./Stylo";

const TEMPS_DU_TRAIT = 480;
const TOTAL = 7;

export default function Questionnaire({ classe }: { classe: Classe }) {
  const router = useRouter();
  const [reponses, setReponses] = useState<Reponse[]>([]);
  const [entoure, setEntoure] = useState<number | null>(null);
  const titre = useRef<HTMLHeadingElement>(null);

  const numero = reponses.length;
  const q = questions[classe][numero];
  const options = q
    ? ordreChoix(numero).map((rang) => ({ rang, texte: q.choix[rang] }))
    : styles.map((s, rang) => ({ rang, texte: s.label }));

  // À chaque question, le lecteur d'écran et le clavier repartent de l'énoncé.
  useEffect(() => titre.current?.focus({ preventScroll: true }), [numero]);

  const suivante = (r: Reponse) => {
    if (!numero) track("diagnostic_debut", { classe });
    setReponses((l) => [...l, r]);
    setEntoure(null);
  };

  const choisir = (rang: number) => {
    if (entoure !== null) return;
    setEntoure(rang);
    // On laisse le temps de voir le crayon entourer la réponse.
    setTimeout(() => {
      if (q) return suivante(String(rang) as Reponse);
      valider("diagnostic");
      track("diagnostic_fin", { classe });
      router.replace(`/diagnostic?copie=${ecrireCopie({ classe, reponses, style: rang })}`);
    }, TEMPS_DU_TRAIT);
  };

  return (
    <section className="quadrillage bg-cream px-4 pb-24 pt-24 sm:px-8 lg:pt-32">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-center justify-between gap-4 text-base font-semibold text-ink">
          <h1>Diagnostic {infos[classe].lieu}</h1>
          <p className="tabular-nums text-ink/70">{numero + 1} sur {TOTAL}</p>
        </div>
        <div className="mb-6 grid grid-cols-7 gap-1.5" aria-hidden="true">
          {Array.from({ length: TOTAL }, (_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-colors duration-300 ${i < numero ? "bg-ink" : i === numero ? "bg-coral" : "bg-ink/15"}`} />
          ))}
        </div>

        <motion.div key={numero} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: "easeOut" }} className="rounded-2xl bg-white p-6 shadow-card sm:p-10">
          <h2 ref={titre} tabIndex={-1} className="mb-8 font-display text-[1.45rem] font-semibold leading-snug tracking-[-0.02em] text-ink focus-visible:outline-none sm:text-3xl sm:leading-snug">
            {q ? q.enonce : "Dernière question, sans bonne réponse : comment tu préfères qu'on t'explique ?"}
          </h2>
          <div className={`grid gap-3 ${q ? "sm:grid-cols-2" : ""}`}>
            {options.map((o) => (
              <button
                key={o.rang}
                type="button"
                onClick={() => choisir(o.rang)}
                aria-pressed={entoure === o.rang}
                className={`flex min-h-[4.25rem] items-center rounded-xl border-2 px-6 py-3 text-left text-lg font-semibold leading-snug text-ink transition-colors ${
                  entoure === null ? "border-ink/20 hover:border-ink hover:bg-cream" : entoure === o.rang ? "border-ink/20" : "border-ink/10 text-ink/50"
                }`}
              >
                <span className="relative">
                  {o.texte}
                  {entoure === o.rang && <Stylo trait="cercle" className="-left-5 -top-3 h-[calc(100%+1.5rem)] w-[calc(100%+2.5rem)] text-coral-dark" />}
                </span>
              </button>
            ))}
          </div>
          {q && (
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 text-base font-semibold text-ink/75">
              <button type="button" disabled={entoure !== null} onClick={() => suivante("s")} className="py-2 underline decoration-ink/30 decoration-2 underline-offset-[6px] hover:text-ink hover:decoration-coral">
                Je ne sais pas
              </button>
              <button type="button" disabled={entoure !== null} onClick={() => suivante("v")} className="py-2 underline decoration-ink/30 decoration-2 underline-offset-[6px] hover:text-ink hover:decoration-coral">
                On ne l&apos;a pas encore vu
              </button>
            </div>
          )}
        </motion.div>

        <div className="mt-6 min-h-11">
          {numero > 0 ? (
            <button type="button" disabled={entoure !== null} onClick={() => setReponses((l) => l.slice(0, -1))} className="inline-flex items-center gap-2 py-2 font-semibold text-ink/75 hover:text-ink">
              <ArrowLeft size={18} aria-hidden="true" /> Question précédente
            </button>
          ) : (
            <p className="text-ink/75">Sans calculatrice, sans note, sans donner ton mail.</p>
          )}
        </div>
      </div>
    </section>
  );
}
