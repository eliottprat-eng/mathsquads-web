"use client";

import { useState } from "react";
import BookingForm from "@/components/pricing/BookingForm";
import Choix from "@/components/accueil/Choix";
import { classes, type Classe } from "@/lib/diagnostic-questions";
import { estimer, etapesParent, infos, semainesAvant } from "@/lib/diagnostic";
import { lieux, pricingByPlace } from "@/lib/pricing";
import CourbeObjectif from "./CourbeObjectif";

const nombre = (n: number) => n.toLocaleString("fr-FR");

function Note({ id, label, valeur, changer }: { id: string; label: string; valeur: number; changer: (n: number) => void }) {
  return (
    <div className="mb-6">
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 font-display text-xl font-semibold text-ink">
        {label}
        <span className="tabular-nums">{valeur}/20</span>
      </label>
      <input id={id} type="range" min={0} max={20} value={valeur} onChange={(e) => changer(Number(e.target.value))} className="mt-2 h-11 w-full accent-coral-dark" />
    </div>
  );
}

export default function ParcoursParent({ niveau }: { niveau: Classe | null }) {
  const [maintenant] = useState(() => Date.now());
  const [classe, setClasse] = useState<Classe>(niveau ?? "premiere");
  const [l, setL] = useState(0);
  const [note, setNote] = useState(9);
  const [objectif, setObjectif] = useState(14);
  const [d, setD] = useState(1);

  const { examen, tarif, form, label } = infos[classe];
  const avantExamen = examen ? semainesAvant(examen.date, maintenant) : 0;
  const delais = [
    { label: "1 mois", semaines: 4 },
    { label: "6 semaines", semaines: 6 },
    { label: "3 mois", semaines: 13 },
    ...(examen && avantExamen > 13 ? [{ label: examen.nom, semaines: avantExamen }] : []),
  ];
  const delai = delais[Math.min(d, delais.length - 1)];
  const { semaines } = delai;
  const lieu = lieux[l];
  const prix = pricingByPlace(lieu.grille).tiers.find((t) => t.level === tarif)!.price;
  const { heures, total, budget, palier } = estimer(note, objectif, semaines, prix);
  const rythme = heures === 1.5 ? "1 h 30" : `${heures} h`;

  // Les deux curseurs partagent l'échelle 0 à 20 ; l'objectif reste au-dessus de la note.
  const changerNote = (n: number) => {
    const valeur = Math.min(n, 19);
    setNote(valeur);
    if (objectif <= valeur) setObjectif(valeur + 1);
  };

  return (
    <>
      <section className="quadrillage bg-cream pb-20 pt-24 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h1 className="mb-6 max-w-4xl font-display text-[2.35rem] font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:text-6xl">
            Combien de cours, et pour quel budget&nbsp;?
          </h1>
          <p className="mb-12 max-w-2xl text-lg leading-relaxed text-ink/80">
            Réglez les notes et le délai. Le rythme et le prix se calculent sur nos vrais tarifs, sans abonnement.
          </p>

          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <Choix titre="Votre enfant est en" options={classes.map((c) => infos[c].label)} actif={classes.indexOf(classe)} choisir={(i) => setClasse(classes[i])} />
              <Choix titre="Les cours" options={lieux.map((x) => x.label)} actif={l} choisir={setL} />
              <Note id="note" label="Sa moyenne aujourd'hui" valeur={note} changer={changerNote} />
              <Note id="objectif" label="L'objectif" valeur={objectif} changer={(n) => setObjectif(Math.max(n, note + 1))} />
              <Choix titre="Dans" options={delais.map((x) => x.label)} actif={delais.indexOf(delai)} choisir={setD} />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-card sm:p-9 lg:sticky lg:top-28">
              <CourbeObjectif note={note} objectif={objectif} duree={`${semaines} semaines`} />
              <dl aria-live="polite" className="mt-6 grid grid-cols-2 items-end gap-x-6 border-t border-ink/15 pt-6">
                <div>
                  <dt className="leading-snug text-ink/75">Rythme conseillé</dt>
                  <dd className="mt-1 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{rythme}<span className="block text-base font-semibold tracking-normal text-ink/75">par semaine</span></dd>
                </div>
                <div>
                  <dt className="leading-snug text-ink/75">Budget estimé</dt>
                  <dd className="mt-1 font-display text-3xl font-bold tabular-nums tracking-[-0.03em] text-coral-dark sm:text-4xl">{nombre(budget)}&nbsp;€<span className="block text-base font-semibold tracking-normal text-ink/75">au total</span></dd>
                </div>
              </dl>
              <p className="mt-5 leading-relaxed text-ink/80">
                {nombre(total)} h de cours à {prix}&nbsp;€/h, dont la première offerte. Compté chaque semaine, vacances comprises. Vous payez à la séance et vous arrêtez quand vous voulez.
              </p>
              {palier && (
                <p className="mt-4 rounded-xl bg-coral-50 p-4 leading-relaxed text-ink">
                  <span className="font-semibold">Franchement, c&apos;est trop court.</span> En {semaines} semaines, visez d&apos;abord {palier}/20. Le reste vient après.
                </p>
              )}
              <p className="mt-4 text-base leading-relaxed text-ink/75">
                C&apos;est un point de départ, que le prof ajuste après la première heure. Personne ne peut garantir une note&nbsp;: elle dépend aussi du travail entre les cours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="quadrillage-tableau bg-ink-900 px-4 py-20 text-white sm:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl">La feuille de route.</h2>
          <ol className="grid gap-x-8 lg:auto-cols-fr lg:grid-flow-col">
            {etapesParent(semaines).map((e) => (
              <li key={e.de} className="border-l-4 border-coral pb-8 pl-5 last:pb-0 lg:border-l-0 lg:border-t-4 lg:pb-0 lg:pl-0 lg:pt-5">
                <p className="font-hand text-3xl font-bold leading-none text-coral-light">{e.de === e.a ? `semaine ${e.de}` : `semaines ${e.de} à ${e.a}`}</p>
                <p className="mt-2.5 max-w-sm text-lg leading-snug">{e.quoi}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="reserver" className="bg-cream px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl">Commencez par l&apos;heure offerte.</h2>
          <BookingForm
            vous
            defaults={{ niveau: form, format: lieu.ville ? "Présentiel" : "Visio (partout en France)", ville: lieu.ville ?? "" }}
            pieceJointe={{
              label: "Votre estimation est jointe à la demande.",
              texte: `Estimation parent, ${label}. De ${note} à ${objectif}/20 en ${semaines} semaines. Rythme conseillé : ${rythme} par semaine, ${nombre(total)} h, budget estimé ${nombre(budget)} €.`,
            }}
          />
        </div>
      </section>
    </>
  );
}
