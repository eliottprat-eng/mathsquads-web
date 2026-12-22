"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { defis, niveauxDefi, ordreDuJour, type NiveauDefi } from "@/lib/defis";
import { valider } from "@/lib/copie";

const jour = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60_000) / 86_400_000);
const jamais = () => () => {};

export default function DefiSection() {
  // Rendu serveur : jour 0 ; le navigateur prend ensuite le vrai jour.
  const aujourdhui = useSyncExternalStore(jamais, jour, () => 0);
  const [niveau, setNiveau] = useState<NiveauDefi>("Collège");
  const [saut, setSaut] = useState(0);
  const [reponse, setReponse] = useState<number | null>(null);

  const numero = (aujourdhui + saut) % 7;
  const defi = defis[niveau][numero];
  const repondu = reponse !== null;

  const changer = (n: NiveauDefi, s: number) => {
    setNiveau(n);
    setSaut(s);
    setReponse(null);
  };

  return (
    <section id="defi" className="bg-coral-dark py-24 text-white lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">Le défi du jour.</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white">
            Une question, un piège, une explication. Il change chaque jour, et il y en a un pour ton niveau.
          </p>
          <div role="group" aria-label="Choisis ton niveau" className="mt-8 flex flex-wrap gap-2.5">
            {niveauxDefi.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={n === niveau}
                onClick={() => changer(n, 0)}
                className={`rounded-xl border-2 px-5 py-2.5 font-semibold transition-colors ${
                  n === niveau ? "border-white bg-white text-coral-deep" : "border-white/50 hover:border-white"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="quadrillage relative rounded-2xl bg-white p-6 text-ink sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={`${niveau}-${numero}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <h3 className="mb-8 font-display text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl">{defi.question}</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {ordreDuJour(numero).map((i) => {
                  const juste = i === 0;
                  const etat = !repondu
                    ? "border-ink/20 bg-white hover:border-coral hover:bg-coral-50"
                    : juste
                      ? "border-sage bg-sage-50"
                      : i === reponse
                        ? "border-coral bg-coral-50"
                        : "border-ink/10 bg-white text-ink/50";
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={repondu}
                      onClick={() => {
                        setReponse(i);
                        valider("defi");
                      }}
                      className={`flex min-h-[3.75rem] items-center justify-between gap-3 rounded-xl border-2 px-5 py-3 text-left text-lg font-semibold transition-colors ${etat}`}
                    >
                      {defi.choix[i]}
                      {repondu && juste && <Check size={22} className="flex-shrink-0 text-sage" aria-label="Bonne réponse" />}
                      {repondu && !juste && i === reponse && <X size={22} className="flex-shrink-0 text-coral-dark" aria-label="Ta réponse" />}
                    </button>
                  );
                })}
              </div>

              <div aria-live="polite">
                {repondu && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.35 }} className="overflow-hidden">
                    <p className="mt-8 font-hand text-3xl font-bold text-coral-deep">
                      {reponse === 0 ? "Bien vu, c'est ça !" : "C'était le piège. Regarde :"}
                    </p>
                    <p className="mt-2 text-lg leading-relaxed text-ink/85">{defi.explication}</p>
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 pb-1">
                      <Link href="#reserver" className="btn-primary group">
                        Continuer avec un prof
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                      </Link>
                      <button type="button" onClick={() => changer(niveau, saut + 1)} className="font-semibold underline decoration-coral decoration-2 underline-offset-8 hover:text-coral-deep">
                        Encore un
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
