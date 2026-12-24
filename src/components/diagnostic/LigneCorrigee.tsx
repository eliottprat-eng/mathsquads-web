"use client";

import { motion } from "framer-motion";
import type { Question } from "@/lib/diagnostic-questions";
import { etat, type Reponse } from "@/lib/diagnostic";
import Stylo from "./Stylo";

const marge = {
  acquis: { texte: "acquis", couleur: "text-sage" },
  bloque: { texte: "à reprendre", couleur: "text-coral-deep" },
  pasVu: { texte: "pas encore vu", couleur: "text-ink/65" },
};

/** Une ligne de la copie : la réponse de l'élève au crayon, la correction au stylo rouge. */
export default function LigneCorrigee({ question: q, reponse, delai = 0 }: { question: Question; reponse: Reponse; delai?: number }) {
  const e = etat(reponse);
  const m = marge[e];
  const rang = Number(reponse);
  const apparition = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { duration: 0.35, delay: delai + 0.35 },
  };

  return (
    <li className="grid border-b border-ink/10 last:border-0 sm:grid-cols-[9.5rem_1fr]">
      <motion.p {...apparition} className={`px-5 pt-5 font-hand text-2xl font-bold leading-none sm:py-6 sm:text-right ${m.couleur}`}>
        {m.texte}
      </motion.p>
      <div className="px-5 pb-6 pt-2 sm:border-l-2 sm:border-coral/45 sm:py-5 sm:pl-6 sm:pr-8">
        <h3 className="font-display text-lg font-bold leading-snug text-ink">{q.theme}</h3>
        <p className="mt-1 leading-snug text-ink/75">{q.enonce}</p>

        {e !== "pasVu" && (
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-lg font-semibold leading-snug text-ink">
            {e === "acquis" && (
              <span className="relative px-1">
                <span className="sr-only">Ta réponse, juste : </span>
                {q.choix[0]}
                <Stylo trait="cercle" delai={delai} className="-inset-x-3 -inset-y-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+1.5rem)] text-sage" />
              </span>
            )}
            {rang > 0 && (
              <span className="relative px-1">
                <span className="sr-only">Ta réponse, fausse : </span>
                {q.choix[rang]}
                <Stylo trait="barre" delai={delai} className="-inset-x-1 inset-y-0 h-full w-[calc(100%+0.5rem)] text-coral-dark" />
              </span>
            )}
            {e === "bloque" && (
              <motion.span {...apparition} className="font-hand text-[1.75rem] font-bold leading-none text-coral-deep">
                <span className="sr-only">Bonne réponse : </span>
                {q.choix[0]}
              </motion.span>
            )}
          </p>
        )}

        {e === "bloque" && (
          <motion.div {...apparition} className="mt-3">
            {rang > 0 && <p className="font-hand text-2xl font-bold leading-[1.15] text-coral-deep">{q.erreurs[rang - 1]}</p>}
            <p className="mt-2 leading-relaxed text-ink/80">{q.methode}</p>
          </motion.div>
        )}
      </div>
    </li>
  );
}
