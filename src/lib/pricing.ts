// Source unique de la grille tarifaire. Affichée sur l'accueil, la page
// /tarifs et les pages villes, et déclarée en données structurées (tarifs/layout).
// Modifier un prix ici le met à jour partout.

import type { PricingGroup } from "./structured-data";

export interface PricingFormula extends PricingGroup {
  /** Titre de la carte (« Présentiel », « En visio »). */
  title: string;
  /** Lieu affiché sous le titre. */
  place: string;
  description: string;
  featured?: boolean;
}

export const levelDetails: Record<string, string> = {
  Collège: "6ème à 3ème",
  Lycée: "2nde à Terminale",
  "CPGE / Post-bac": "Prépa, licence, BTS…",
};

export const pricing: PricingFormula[] = [
  {
    title: "Présentiel",
    place: "Lyon & Lille",
    area: "Lyon & Lille",
    areaServed: ["Lyon", "Lille"],
    courseMode: "onsite",
    description: "Chez toi ou dans un espace dédié, à Lyon et à Lille.",
    tiers: [
      { level: "Collège", price: 20 },
      { level: "Lycée", price: 25 },
      { level: "CPGE / Post-bac", price: 30 },
    ],
  },
  {
    title: "Présentiel",
    place: "Paris",
    area: "Paris",
    areaServed: ["Paris"],
    courseMode: "onsite",
    description: "Chez toi ou dans un espace dédié, à Paris.",
    tiers: [
      { level: "Collège", price: 25 },
      { level: "Lycée", price: 30 },
      { level: "CPGE / Post-bac", price: 35 },
    ],
  },
  {
    title: "En visio",
    place: "Partout en France",
    area: "Distanciel, toute la France",
    areaServed: ["France"],
    courseMode: "online",
    description: "Tableau blanc partagé et supports numériques, depuis chez toi.",
    featured: true,
    tiers: [
      { level: "Collège", price: 20 },
      { level: "Lycée", price: 20 },
      { level: "CPGE / Post-bac", price: 25 },
    ],
  },
];

export const pricingByPlace = (place: "Lyon & Lille" | "Paris" | "Partout en France") =>
  pricing.find((p) => p.place === place)!;

/** Prix de départ d'un niveau, toutes formules confondues (ex. « Lycée » → 20). */
export const minPrice = (level: string) =>
  Math.min(...pricing.flatMap((f) => f.tiers.filter((t) => t.level === level).map((t) => t.price)));

/** Lieux proposés à la réservation, et la grille qui s'y applique. */
export const lieux = [
  { label: "En visio", grille: "Partout en France", ville: null },
  { label: "Lyon", grille: "Lyon & Lille", ville: "Lyon" },
  { label: "Lille", grille: "Lyon & Lille", ville: "Lille" },
  { label: "Paris", grille: "Paris", ville: "Paris" },
] as const;
