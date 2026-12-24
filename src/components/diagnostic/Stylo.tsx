"use client";

import { motion } from "framer-motion";

const traits = {
  /** Réponse entourée au crayon. */
  cercle: { d: "M150 8C96 -2 14 6 6 34c-7 26 76 32 122 28 44-4 68-16 66-32C191 12 138 4 88 8", epaisseur: 3 },
  /** Réponse barrée au stylo rouge, en biais pour traverser aussi une réponse sur deux lignes. */
  barre: { d: "M0 52C60 44 140 30 200 18", epaisseur: 2.25 },
};

const devoiler = {
  cache: { clipPath: "inset(-20% 100% -20% -5%)" },
  trace: { clipPath: "inset(-20% -5% -20% -5%)" },
};

/**
 * Trait de stylo dévoilé de gauche à droite sur un texte (parent en position relative).
 * - Dévoilé, et non tracé avec `pathLength` : étiré sur une réponse longue, le tracé
 *   s'arrêtait à mi-chemin.
 * - C'est le cadre, jamais masqué, qui détecte l'arrivée à l'écran : un dessin
 *   entièrement masqué est vu comme hors écran et ne se dévoilait pas toujours.
 */
export default function Stylo({ trait, delai = 0, className = "" }: { trait: keyof typeof traits; delai?: number; className?: string }) {
  const t = traits[trait];
  return (
    <motion.span aria-hidden="true" initial="cache" whileInView="trace" viewport={{ once: true }} className={`pointer-events-none absolute ${className}`}>
      <motion.svg
        viewBox="0 0 200 70"
        preserveAspectRatio="none"
        variants={devoiler}
        transition={{ duration: 0.4, delay: delai, ease: "easeOut" }}
        className="h-full w-full overflow-visible"
      >
        <path d={t.d} fill="none" stroke="currentColor" strokeWidth={t.epaisseur} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </motion.svg>
    </motion.span>
  );
}
