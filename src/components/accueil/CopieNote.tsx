"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { exercices, useCopie } from "@/lib/copie";

// La note du visiteur, entourée en rouge comme sur une copie. Elle n'apparaît
// qu'au premier exercice réussi, et sert ensuite de sommaire.
export default function CopieNote() {
  const { faits, note } = useCopie();
  const [ouvert, setOuvert] = useState(false);
  if (!faits.length) return null;
  const complet = faits.length === exercices.length;

  return (
    <div className="fixed right-[4.25rem] top-2 max-[359px]:right-14 max-[359px]:origin-right max-[359px]:scale-75 z-[60] lg:bottom-5 lg:left-1.5 lg:right-auto lg:top-auto">
      <AnimatePresence>
        {ouvert && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute -right-12 top-full mt-3 w-72 lg:bottom-full lg:left-2 lg:right-auto lg:top-auto lg:mb-3 lg:mt-0 rounded-2xl border border-ink/10 bg-white p-5 shadow-card">
            <button type="button" onClick={() => setOuvert(false)} aria-label="Fermer ma copie" className="absolute right-3 top-3 p-1.5 text-ink/60 hover:text-ink">
              <X size={18} />
            </button>
            <p className="mb-1 font-display text-lg font-bold text-ink">Ta copie</p>
            <p className="mb-3 text-sm leading-snug text-ink/70">
              {complet ? "20 sur 20. Il ne manque plus que le prof." : "On part de 8, comme Lucas. Chaque exercice vaut 3 points."}
            </p>
            <ul className="space-y-1">
              {exercices.map((e) => {
                const fait = faits.includes(e.id);
                return (
                  <li key={e.id}>
                    <a href={`#${e.id}`} onClick={() => setOuvert(false)} className={`flex items-center gap-2.5 rounded-lg py-1.5 text-sm font-semibold ${fait ? "text-ink/60" : "text-ink hover:text-coral-deep"}`}>
                      <span className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border-2 ${fait ? "border-sage bg-sage text-white" : "border-ink/30"}`}>
                        {fait && <Check size={13} strokeWidth={3} aria-label="Fait" />}
                      </span>
                      {e.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={() => setOuvert(!ouvert)}
        aria-expanded={ouvert}
        aria-label={`Ta copie : ${note} sur 20`}
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: -6 }}
        whileHover={{ rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
        className="relative flex h-[3.35rem] w-[3.35rem] items-center lg:h-[3.75rem] lg:w-[3.75rem] justify-center rounded-full bg-white font-hand font-bold text-coral-dark shadow-card"
      >
        <svg aria-hidden="true" viewBox="0 0 80 80" className="absolute inset-0">
          <motion.path key={note} d="M58 12C38 2 10 12 7 38c-3 24 18 37 38 34 20-2 31-19 28-37C71 18 56 7 36 9" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
        </svg>
        <motion.span key={note} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="text-[1.3rem] leading-none lg:text-[1.45rem]">
          {note}<span className="text-[0.8rem]">/20</span>
        </motion.span>
      </motion.button>
    </div>
  );
}
