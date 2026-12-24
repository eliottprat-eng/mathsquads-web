"use client";

import { motion } from "framer-motion";

const Y = (note: number) => 300 - note * 13;

/** De la note actuelle à l'objectif. En pointillés : c'est un cap, pas une promesse. */
export default function CourbeObjectif({ note, objectif, duree }: { note: number; objectif: number; duree: string }) {
  const points = [
    { x: 95, n: note, mois: "aujourd'hui" },
    { x: 585, n: objectif, mois: duree },
  ];
  return (
    <svg viewBox="0 0 680 350" role="img" aria-label={`De ${note} sur 20 aujourd'hui à ${objectif} sur 20 comme objectif, en ${duree}`} className="w-full">
      {[0, 10, 20].map((n) => (
        <g key={n} className="text-ink">
          <path d={`M36 ${Y(n)}H680`} stroke="currentColor" strokeWidth="1.5" opacity={n ? 0.14 : 0.6} />
          <text x="26" y={Y(n) + 9} textAnchor="end" fontSize="32" className="fill-ink/70 font-hand">{n}</text>
        </g>
      ))}
      <motion.path
        animate={{ d: `M95 ${Y(note)}C270 ${Y(note)} 390 ${Y(objectif)} 585 ${Y(objectif)}` }}
        initial={false}
        transition={{ type: "spring", stiffness: 180, damping: 24 }}
        className="text-coral"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="1 17"
      />
      {points.map((p) => (
        <g key={p.x}>
          <motion.g initial={false} animate={{ y: Y(p.n) }} transition={{ type: "spring", stiffness: 180, damping: 24 }}>
            <circle cx={p.x} cy="0" r="13" className="fill-coral stroke-white" strokeWidth="5" />
            <text x={p.x} y={p.n > 15 ? 62 : -26} textAnchor="middle" fontSize="60" className="fill-ink font-display font-bold tabular-nums tracking-tighter">{p.n}</text>
          </motion.g>
          <text x={p.x} y="342" textAnchor={p.x < 300 ? "start" : "end"} dx={p.x < 300 ? -55 : 90} fontSize="38" className="fill-ink/75 font-hand font-bold">{p.mois}</text>
        </g>
      ))}
    </svg>
  );
}
