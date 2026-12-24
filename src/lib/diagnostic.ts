// Logique du diagnostic (/diagnostic) : lecture d'une copie, plan de la première
// heure, estimation pour les parents, plan de révision avant un contrôle.
// Fonctions pures, contrôlées par : node scripts/check-diagnostic.mts

import type { Classe, Question } from "./diagnostic-questions";

export interface InfoClasse {
  label: string;
  /** « en Première », « au collège ». */
  lieu: string;
  /** Niveau de la grille dans lib/pricing. */
  tarif: "Collège" | "Lycée" | "CPGE / Post-bac";
  /** Valeur attendue par le formulaire de réservation. */
  form: string;
  /** Épreuve de maths 2027 (dates sourcées dans lib/level-pages et les actualités). */
  examen?: { nom: string; date: string };
}

export const infos: Record<Classe, InfoClasse> = {
  college: { label: "Collège", lieu: "au collège", tarif: "Collège", form: "Collège", examen: { nom: "Le brevet", date: "2027-06-28" } },
  seconde: { label: "Seconde", lieu: "en Seconde", tarif: "Lycée", form: "Lycée" },
  premiere: { label: "Première", lieu: "en Première", tarif: "Lycée", form: "Lycée", examen: { nom: "L'épreuve de juin", date: "2027-06-21" } },
  terminale: { label: "Terminale", lieu: "en Terminale", tarif: "Lycée", form: "Lycée", examen: { nom: "Le bac", date: "2027-06-16" } },
  prepa: { label: "Prépa, post-bac", lieu: "en prépa ou post-bac", tarif: "CPGE / Post-bac", form: "Prépa (CPGE)" },
};

// ── La copie de l'élève ─────────────────────────────────────────────────────

/** Rang du choix (« 0 » = juste), « s » = je ne sais pas, « v » = pas encore vu. */
export type Reponse = "0" | "1" | "2" | "3" | "s" | "v";

export interface Copie {
  classe: Classe;
  reponses: Reponse[];
  /** Rang dans `styles` (lib/diagnostic-profs). */
  style: number;
}

/** La copie tient dans l'adresse de la page : rien n'est enregistré, et elle se partage. */
export const ecrireCopie = (c: Copie) => `${c.classe}.${c.reponses.join("")}.${c.style}`;

export function lireCopie(code: string | null): Copie | null {
  const m = code?.match(/^(college|seconde|premiere|terminale|prepa)\.([0-3sv]{6})\.([0-2])$/);
  return m ? { classe: m[1] as Classe, reponses: m[2].split("") as Reponse[], style: Number(m[3]) } : null;
}

export const etat = (r: Reponse) => (r === "0" ? "acquis" : r === "v" ? "pasVu" : "bloque");

export function trier(qs: readonly Question[], reponses: Reponse[]) {
  const garder = (e: ReturnType<typeof etat>) => qs.filter((_, i) => etat(reponses[i]) === e);
  return { acquis: garder("acquis"), bloque: garder("bloque"), pasVu: garder("pasVu") };
}
export type Tri = ReturnType<typeof trier>;

/** « a, b et c » */
export const enumerer = (noms: string[]) =>
  noms.length < 2 ? (noms[0] ?? "") : `${noms.slice(0, -1).join(", ")} et ${noms[noms.length - 1]}`;

export function titreCopie({ bloque, pasVu }: Tri): string {
  const noms = bloque.map((q) => q.nom);
  if (noms.length > 2) return `On commence par ${noms[0]}.`;
  if (noms.length) return `Ça bloque sur ${enumerer(noms)}.`;
  return pasVu.length === 6 ? "Tout est encore à découvrir." : "Rien ne bloque. On vise plus haut.";
}

/** La première heure, minute par minute. */
export function planHeure({ bloque, pasVu, acquis }: Tri): { de: number; a: number; quoi: string }[] {
  const bilan = { de: 50, a: 60, quoi: "Bilan : ce qui est réglé, et la suite si vous continuez." };
  const [un, deux] = bloque.map((q) => q.nom);
  if (!un) {
    const cap = pasVu[0]?.nom ?? acquis[acquis.length - 1].nom;
    return [
      { de: 0, a: 10, quoi: "Un exercice long, pour vérifier que les bases tiennent." },
      { de: 10, a: 50, quoi: pasVu.length ? `Prendre de l'avance sur ${cap}.` : `Aller plus loin sur ${cap}, avec des exercices plus durs.` },
      bilan,
    ];
  }
  const debut = { de: 0, a: 10, quoi: `On repart de la copie : d'où vient l'erreur sur ${un} ?` };
  return deux
    ? [debut, { de: 10, a: 30, quoi: `La méthode pour ${un}, puis des exercices.` }, { de: 30, a: 50, quoi: `Même chose pour ${deux}.` }, bilan]
    : [debut, { de: 10, a: 30, quoi: `La méthode pour ${un}, posée calmement.` }, { de: 30, a: 50, quoi: "Des exercices de contrôle, de plus en plus vite." }, bilan];
}

/** Ce que le prof lit dans la demande de réservation. */
export function resumeCopie(classe: Classe, t: Tri, style: string): string {
  const partie = (titre: string, qs: Question[]) => (qs.length ? `${titre} : ${qs.map((q) => q.theme).join(", ")}. ` : "");
  return `Diagnostic ${infos[classe].label}. ${partie("À reprendre", t.bloque)}${partie("Acquis", t.acquis)}${partie("Pas encore vu", t.pasVu)}Préfère : ${style}.`;
}

// ── L'estimation pour les parents ───────────────────────────────────────────

export const semainesAvant = (date: string, maintenant: number) =>
  Math.floor((new Date(`${date}T08:00:00`).getTime() - maintenant) / (7 * 86_400_000));

/**
 * Rythme de départ conseillé et volume de cours.
 * ponytail: règle simple (points à gagner par semaine), à recaler par Marin et
 * Eliott sur les vrais élèves. Repères : 8 à 16 en 6 mois = 1 h, 9 à 14 en 6 semaines = 2 h.
 */
export function estimer(note: number, objectif: number, semaines: number, prixHeure: number) {
  const parSemaine = (objectif - note) / semaines;
  const heures = parSemaine <= 0.4 ? 1 : parSemaine <= 0.8 ? 1.5 : 2;
  const total = heures * semaines;
  return {
    heures,
    total,
    // La première heure est offerte.
    budget: Math.max(0, total - 1) * prixHeure,
    /** Objectif trop haut pour le délai : on propose une première marche. */
    palier: parSemaine > 1.5 ? note + Math.max(1, Math.floor(semaines * 0.8)) : null,
  };
}

/** Les étapes d'un accompagnement, en numéros de semaine. */
export function etapesParent(semaines: number): { de: number; a: number; quoi: string }[] {
  const milieu = Math.max(2, Math.round(semaines * 0.45));
  const fin = Math.max(milieu + 1, Math.round(semaines * 0.8));
  return [
    { de: 1, a: 1, quoi: "La première heure, offerte. Le prof repère ce qui bloque et confirme le rythme." },
    { de: 2, a: milieu, quoi: "Les bases qui manquent, une notion à la fois." },
    { de: milieu + 1, a: fin, quoi: "La méthode et la rédaction, sur des exercices de contrôle." },
    ...(fin < semaines ? [{ de: fin + 1, a: semaines, quoi: "Des sujets complets, en temps limité." }] : []),
  ];
}

// ── Contrôle dans moins de 48 h ─────────────────────────────────────────────

const HEURE = 3_600_000;
/** Après 20 h, on ne promet plus de cours pour le soir même. */
const soireePassee = (d: Date) => d.getHours() >= 20;
export const estTard = (d: Date) => soireePassee(d) || d.getHours() < 5;

export interface Creneau {
  label: string;
  date: Date;
}

export function creneaux(maintenant: Date): Creneau[] {
  const le = (jours: number, heure: number) => {
    const d = new Date(maintenant);
    d.setDate(d.getDate() + jours);
    d.setHours(heure, 0, 0, 0);
    return d;
  };
  return [
    { label: "Ce matin", date: le(0, 8) },
    { label: "Cet après-midi", date: le(0, 14) },
    { label: "Demain matin", date: le(1, 8) },
    { label: "Demain après-midi", date: le(1, 14) },
    { label: "Après-demain matin", date: le(2, 8) },
    { label: "Après-demain après-midi", date: le(2, 14) },
  ].filter((c) => {
    const h = (c.date.getTime() - maintenant.getTime()) / HEURE;
    return h >= 1 && h <= 48;
  });
}

export const tempsRestant = (maintenant: Date, controle: Date) => {
  const minutes = Math.max(0, Math.floor((controle.getTime() - maintenant.getTime()) / 60_000));
  return { heures: Math.floor(minutes / 60), minutes: minutes % 60 };
};

/** `cours` : reste-t-il une soirée où un prof peut vraiment intervenir ? */
export function planUrgence(maintenant: Date, controle: Date, chapitre: string) {
  const minuit = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const jours = Math.round((minuit(controle) - minuit(maintenant)) / (24 * HEURE));
  const tard = estTard(maintenant);
  const demain = soireePassee(maintenant);
  const soirs = jours - (demain ? 1 : 0);

  const avantEntrer = { quand: "Avant d'entrer", quoi: "10 minutes : tu réécris les formules de tête, puis tu compares avec ton cours." };
  const dormir = { quand: "Ensuite", quoi: "Tu dors. À cette heure-ci, le sommeil rapporte plus que les révisions." };

  if (soirs < 1) {
    return {
      cours: false,
      etapes: [
        { quand: "Maintenant", quoi: `${tard ? "20 minutes, pas plus" : "25 minutes"} : tu refais un exercice corrigé sur ${chapitre}, en cachant la solution.` },
        ...(tard ? [dormir] : [{ quand: "Ensuite", quoi: "Tu relis seulement ce que tu as raté, pas tout le chapitre." }]),
        avantEntrer,
      ],
    };
  }
  const avecProf = (quand: string) => ({ quand, quoi: `1 heure avec un prof, offerte : la méthode pour ${chapitre}, puis deux exercices types.` });
  if (soirs === 1) {
    return {
      cours: true,
      etapes: [
        ...(tard ? [{ quand: "Maintenant", quoi: "Tu envoies ta demande, puis tu dors." }] : []),
        avecProf(demain ? "Demain" : "Aujourd'hui"),
        { quand: demain ? "Demain soir" : "Ce soir", quoi: "20 minutes seul : tu refais les deux exercices sans aide." },
        avantEntrer,
      ],
    };
  }
  return {
    cours: true,
    etapes: [
      avecProf("Aujourd'hui"),
      { quand: "Ce soir", quoi: "15 minutes : tu écris ta fiche. Une page, pas plus." },
      { quand: "Demain soir", quoi: "Un contrôle blanc en temps réel, puis tu corriges." },
      avantEntrer,
    ],
  };
}
