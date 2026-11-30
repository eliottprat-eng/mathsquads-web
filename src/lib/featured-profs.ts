// Sélection des profs mis en avant sur la page d'accueil, dérivée de profs.ts
// (aucune donnée dupliquée). Seules les photos hébergées dans /public sont
// utilisées ici, pour que l'accueil ne dépende d'aucun service externe.

import { cities, schoolLogos, type Prof, type SchoolKey } from "./profs";

const allProfs: Prof[] = cities.flatMap((c) => c.profs);

const byName = (name: string): Prof => {
  const prof = allProfs.find((p) => p.name === name);
  if (!prof) throw new Error(`Prof introuvable dans profs.ts : ${name}`);
  return prof;
};

const hasLocalPhoto = (p: Prof) => p.photo.startsWith("/");

/** Hero : les deux fondateurs en grand, puis Raphaël Soeung en plus petit. */
export const heroProfs: Prof[] = [
  byName("Eliott Prat"),
  byName("Marin Delzoppo"),
  byName("Raphaël Soeung"),
];

/** Profs de la section « Tes futurs profs » (ceux qui ne sont pas déjà dans le hero). */
export const showcaseProfs: Prof[] = allProfs.filter(
  (p) => hasLocalPhoto(p) && !heroProfs.includes(p)
);

/** Petite pile d'avatars utilisée comme preuve sociale. */
export const avatarProfs: Prof[] = allProfs.filter(hasLocalPhoto).slice(0, 5);

/** Écoles réellement représentées dans l'équipe, dans l'ordre d'affichage. */
export const teamSchools: { key: SchoolKey; src: string; alt: string }[] = (
  ["emlyon", "mines", "escp", "edhec"] as SchoolKey[]
)
  .filter((key) => allProfs.some((p) => p.logos.includes(key)))
  .map((key) => ({ key, ...schoolLogos[key] }));

/** Prénom + initiale du nom, pour les légendes courtes. */
export const shortName = (p: Prof) => {
  const [first, ...rest] = p.name.split(" ");
  return rest.length ? `${first} ${rest[rest.length - 1][0]}.` : first;
};

/** École affichée en légende : sans « business school ». */
export const shortSchool = (p: Prof) => p.school.replace(/ business school/i, "");

/** Profs par nom, pour les mosaïques des pages intérieures. */
export const profsByName = (...names: string[]): Prof[] => names.map(byName);

/** Toute l'équipe, dans l'ordre de profs.ts (fondateurs en premier). */
export const teamProfs: Prof[] = allProfs;
