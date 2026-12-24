"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Phone } from "lucide-react";
import BookingForm from "@/components/pricing/BookingForm";
import Choix from "@/components/accueil/Choix";
import { classes, questions, type Classe } from "@/lib/diagnostic-questions";
import { creneaux, estTard, infos, planUrgence, tempsRestant } from "@/lib/diagnostic";

const deuxChiffres = (n: number) => String(n).padStart(2, "0");

export default function ParcoursUrgence({ niveau }: { niveau: Classe | null }) {
  const [maintenant, setMaintenant] = useState(() => new Date());
  const [choisi, setChoisi] = useState<string | null>(null);
  const [classe, setClasse] = useState<Classe | null>(niveau);
  const [theme, setTheme] = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => setMaintenant(new Date()), 20_000);
    return () => clearInterval(t);
  }, []);

  const options = creneaux(maintenant);
  const creneau = options.find((c) => c.label === choisi) ?? options[0];
  const quand = creneau.label.toLowerCase();
  const reste = tempsRestant(maintenant, creneau.date);

  const chapitres = classe ? questions[classe] : [];
  const chapitre = chapitres.find((q) => q.theme === theme);
  const { cours, etapes } = planUrgence(maintenant, creneau.date, chapitre?.nom ?? "ton chapitre");
  const tard = estTard(maintenant);
  const details = [classe && infos[classe].label, chapitre?.theme].filter(Boolean).join(", ");
  const sms = `sms:+33783535772?&body=${encodeURIComponent(`Bonjour, j'ai un contrôle de maths ${quand}${details ? ` (${details})` : ""}. Un prof est disponible ?`)}`;

  return (
    <>
      {/* Le menu est écrit en bleu nuit : on lui laisse une bande crème. */}
      <div className="h-16 bg-cream lg:h-20" />
      <section className="quadrillage-tableau bg-ink-900 pb-20 pt-12 text-white lg:pb-28 lg:pt-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h1 className="mb-10 font-display text-[2.35rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl">Ton contrôle, c&apos;est quand&nbsp;?</h1>
            <Choix sombre titre="Il est" options={options.map((c) => c.label)} actif={options.indexOf(creneau)} choisir={(i) => setChoisi(options[i].label)} />
            <Choix sombre titre="Je suis en" options={classes.map((c) => infos[c].label)} actif={classe ? classes.indexOf(classe) : -1} choisir={(i) => { setClasse(classes[i]); setTheme(null); }} />
            {classe && (
              <Choix sombre titre="Il porte sur" options={[...chapitres.map((q) => q.theme), "Autre chose"]} actif={chapitre ? chapitres.indexOf(chapitre) : 6} choisir={(i) => setTheme(chapitres[i]?.theme ?? null)} />
            )}
          </div>

          <div>
            <p className="text-lg text-white/80">Il te reste, jusqu&apos;à {creneau.date.getHours()}&nbsp;h {quand}&nbsp;:</p>
            <p role="timer" className="mt-1 font-display text-[4.2rem] font-bold leading-none tracking-[-0.05em] tabular-nums sm:text-[7rem]">
              {reste.heures}<span className="text-[0.5em] text-coral-light"> h </span>{deuxChiffres(reste.minutes)}
            </p>
            <ol aria-live="polite" className="mt-10 border-t border-white/20">
              {etapes.map((e) => (
                <li key={e.quand} className="grid gap-x-6 gap-y-1 border-b border-white/20 py-5 sm:grid-cols-[9.5rem_1fr]">
                  <p className="font-hand text-[1.7rem] font-bold leading-tight text-coral-light">{e.quand}</p>
                  <p className="text-lg leading-snug">{e.quoi}</p>
                </li>
              ))}
            </ol>

            {cours && !tard ? (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="tel:0783535772" className="btn-primary px-7 py-4 text-lg"><Phone size={19} aria-hidden="true" /> 07 83 53 57 72</a>
                <a href={sms} className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 px-6 py-3.5 font-semibold transition-colors hover:border-white lg:hidden"><MessageSquare size={18} aria-hidden="true" /> Envoyer un SMS</a>
                <p className="w-full text-white/80">Appelle maintenant, c&apos;est le plus rapide. Sinon, laisse ton numéro plus bas&nbsp;: on te rappelle aujourd&apos;hui.</p>
              </div>
            ) : (
              <p className="mt-8 text-lg leading-relaxed text-white/90">
                {cours
                  ? "Laisse ton numéro plus bas : on te rappelle demain dans la journée."
                  : "Soyons honnêtes : c'est trop court pour caler un cours avant ce contrôle. Fais ce plan ce coup-ci, et on prépare le prochain ensemble."}
              </p>
            )}
          </div>
        </div>
      </section>

      <section id="reserver" className="bg-cream px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl">
            {cours ? "Laisse ton numéro." : "Prépare le prochain."}
          </h2>
          <BookingForm
            key={cours ? "urgent" : "prochain"}
            delai={cours ? (tard ? "demain" : "aujourd'hui") : undefined}
            urgence={cours ? quand : undefined}
            defaults={{ niveau: classe ? infos[classe].form : "", format: "Visio (partout en France)" }}
            pieceJointe={{ label: "Ton contrôle est indiqué dans la demande.", texte: `Contrôle ${quand}${details ? `, ${details}` : ""}.${cours ? "" : " Trop court pour un cours avant : prévoir le suivant."}` }}
          />
        </div>
      </section>
    </>
  );
}
