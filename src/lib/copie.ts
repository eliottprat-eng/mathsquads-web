"use client";

import { useSyncExternalStore } from "react";
import { track } from "@vercel/analytics";

// La « copie » du visiteur : chaque exercice fait sur l'accueil rapporte des points.
// On part de 8/20, comme Lucas (lib/testimonials), et on peut finir à 20.
// Rien n'est enregistré : la copie vit le temps de la visite.

export const exercices = [
  { id: "courbe", label: "Trouver le sommet de la courbe" },
  { id: "declic", label: "Voir d'où vient le 2ab" },
  { id: "diagnostic", label: "Faire le diagnostic" },
  { id: "reserver", label: "Composer ton premier cours" },
] as const;

export type ExerciceId = (typeof exercices)[number]["id"];

const NOTE_DEPART = 8;
const POINTS = 3;

let faits: readonly ExerciceId[] = [];
const AUCUN: readonly ExerciceId[] = [];
const abonnes = new Set<() => void>();

export function valider(id: ExerciceId) {
  if (faits.includes(id)) return;
  faits = [...faits, id];
  track("exercice", { id });
  abonnes.forEach((f) => f());
}

export function useCopie() {
  const liste = useSyncExternalStore(
    (f) => {
      abonnes.add(f);
      return () => abonnes.delete(f);
    },
    () => faits,
    () => AUCUN
  );
  return { faits: liste, note: NOTE_DEPART + POINTS * liste.length };
}
