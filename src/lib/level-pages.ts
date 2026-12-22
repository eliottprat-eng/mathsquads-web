// Contenu des pages par classe (/cours-maths-seconde, -premiere, -terminale) et
// du bloc prépa de /cpge-postbac, rendus par src/components/level/LevelPage.tsx.
//
// Les prix viennent de src/lib/pricing.ts. Les programmes, dates et horaires
// viennent des sources officielles listées dans `sources` (relevées le 22/12/2026).

import type { Faq } from "@/lib/faqs";
import { pricing, pricingByPlace } from "@/lib/pricing";

export interface LevelSection {
  title: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
  link?: { href: string; label: string };
}

export interface LevelPageData {
  path: string;
  /** Nom court : fil d'Ariane, encart, titre des profs. */
  name: string;
  /** Niveau de la grille tarifaire (src/lib/pricing.ts). */
  priceLevel: "Lycée" | "CPGE / Post-bac";
  title: string;
  metaDescription: string;
  heroTitle: string;
  heroHighlight: string;
  heroText: string;
  /** Noms exacts dans src/lib/profs.ts. */
  profNames: string[];
  datePublished: string;
  dateModified: string;
  dateModifiedDisplay: string;
  keyPoints: string[];
  sections: LevelSection[];
  priceTitle: string;
  faqs: Faq[];
  sources: { label: string; href: string }[];
}

const priceOf = (place: Parameters<typeof pricingByPlace>[0], level: LevelPageData["priceLevel"]) =>
  pricingByPlace(place).tiers.find((t) => t.level === level)!.price;

/** Prix d'un niveau par lieu, pour le tableau de la page. */
export const pricesForLevel = (level: LevelPageData["priceLevel"]) =>
  pricing.map((f) => ({
    level:
      f.courseMode === "online"
        ? "En visio, partout en France"
        : `À domicile, ${f.place === "Paris" ? "Paris, Colombes et Hauts-de-Seine" : "Lyon et Lille"}`,
    price: f.tiers.find((t) => t.level === level)!.price,
  }));

const lycee = {
  visio: priceOf("Partout en France", "Lycée"),
  lyonLille: priceOf("Lyon & Lille", "Lycée"),
  paris: priceOf("Paris", "Lycée"),
};
const prepa = {
  visio: priceOf("Partout en France", "CPGE / Post-bac"),
  lyonLille: priceOf("Lyon & Lille", "CPGE / Post-bac"),
  paris: priceOf("Paris", "CPGE / Post-bac"),
};

const lyceePriceText = `${lycee.visio}€/h en visio partout en France, ${lycee.lyonLille}€/h à domicile à Lyon et à Lille, ${lycee.paris}€/h à domicile à Paris, à Colombes et dans les Hauts-de-Seine`;
const prepaPriceText = `${prepa.visio}€/h en visio partout en France, ${prepa.lyonLille}€/h à domicile à Lyon et à Lille, ${prepa.paris}€/h à domicile à Paris, à Colombes et dans les Hauts-de-Seine`;

const calendrier = {
  label: "Calendrier des examens 2027, ministère de l'Éducation nationale",
  href: "https://www.education.gouv.fr/reussir-au-lycee/baccalaureat-brevet-cap-parcoursup-le-calendrier-2027-341384",
};

const prepaPcsi = {
  label: "La prépa PCSI, Onisep",
  href: "https://www.onisep.fr/formation/apres-le-bac-les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-scientifiques/la-prepa-pcsi-physique-chimie-et-sciences-de-l-ingenieur",
};

const dates = {
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  dateModifiedDisplay: "22 décembre 2026",
};

export const secondePage: LevelPageData = {
  path: "/cours-maths-seconde",
  name: "Cours de maths en Seconde",
  priceLevel: "Lycée",
  title: `Cours particuliers de maths en Seconde dès ${lycee.visio}€/h`,
  metaDescription: `Prof de maths pour la Seconde, en visio ou à domicile (Lyon, Lille, Paris, Colombes). Nouveau programme 2026, méthode, choix de la spécialité. Dès ${lycee.visio}€/h.`,
  heroTitle: "Cours particuliers de maths",
  heroHighlight: "en Seconde",
  heroText: `Un prof de grande école pour prendre le rythme du lycée, en visio partout en France ou à domicile. Dès ${lycee.visio}€/h, première heure offerte.`,
  profNames: ["Elisa Sergers", "Paul Prieur", "Oscar Loisel", "Héloïse Bourgoin"],
  ...dates,
  keyPoints: ["Nouveau programme 2026", "Visio ou à domicile"],
  sections: [
    {
      title: "Pourquoi prendre des cours de maths en Seconde ?",
      paragraphs: [
        `Un cours particulier en Seconde sert à combler les lacunes du collège, à prendre la méthode du lycée et à choisir ses spécialités sans subir ses notes. Avec MathSquads, il coûte ${lycee.visio}€/h en visio et à partir de ${lycee.lyonLille}€/h à domicile. La première heure est offerte.`,
        "C'est souvent l'année où les notes baissent. On ne demande plus seulement un résultat, mais un raisonnement écrit. Un élève qui s'en sortait au collège en refaisant les mêmes exercices peut se retrouver perdu dès le premier trimestre, sans avoir moins travaillé.",
      ],
    },
    {
      title: "Qu'est-ce qui change dans le programme de maths de Seconde en 2026 ?",
      paragraphs: [
        "Un nouveau programme s'applique depuis la rentrée 2026. Les élèves ont 4 heures de maths par semaine. Voici ce que nous travaillons avec eux :",
      ],
      bullets: [
        { label: "Nombres et algèbre", text: "intervalles, équations, inéquations, identités remarquables, tableaux de signes." },
        { label: "Fonctions", text: "fonctions de référence (affine, carré, inverse, racine carrée, cube et désormais valeur absolue), variations, lecture de courbes." },
        { label: "Géométrie", text: "vecteurs, coordonnées, équations de droites." },
        { label: "Statistiques et probabilités", text: "tableaux croisés, et les probabilités conditionnelles avec les arbres, qui étaient vues en Première jusqu'ici." },
        { label: "Automatismes", text: "calcul, fractions, pourcentages, sans calculatrice." },
      ],
    },
    {
      title: "Faut-il garder la spécialité maths en Première ?",
      paragraphs: [
        "La spécialité maths est utile, et souvent attendue, pour une prépa scientifique ou ECG, une école d'ingénieurs, l'informatique ou l'économie. Le choix se prépare pendant l'année de Seconde. Une note moyenne ne doit pas suffire à y renoncer : elle vient parfois d'un ou deux chapitres mal posés, qui se reprennent.",
        "Votre prof peut vous dire franchement où en est l'élève, ce qui lui manque pour suivre la spécialité et combien de temps il faut pour le rattraper.",
      ],
    },
    {
      title: "Comment préparer dès la Seconde l'épreuve de maths de Première ?",
      paragraphs: [
        "Tous les élèves de Première passent une épreuve écrite de maths, avec ou sans la spécialité. Elle se fait sans calculatrice, et une partie des questions porte sur des automatismes travaillés dès le collège et la Seconde. Dix minutes de calcul régulières pendant l'année évitent de tout reprendre plus tard.",
      ],
      link: { href: "/cours-maths-premiere", label: "Comment se passe l'épreuve anticipée de maths en Première" },
    },
    {
      title: "Comment se passe un cours avec MathSquads ?",
      paragraphs: [
        "Vous remplissez le formulaire, nous vous rappelons sous 24 h pour comprendre la classe, les dernières notes et ce qui bloque, puis nous proposons un prof. En visio, le prof et l'élève écrivent tous les deux sur un tableau blanc partagé. À domicile, le prof se déplace à Lyon, à Lille, à Paris, à Colombes et dans les communes voisines.",
        "Le prof part du cours et des contrôles du lycée de l'élève. Entre deux séances, il reste joignable par message.",
      ],
    },
  ],
  priceTitle: "Combien coûte un cours de maths en Seconde ?",
  faqs: [
    {
      q: "Combien coûte un cours particulier de maths en Seconde ?",
      a: `${lyceePriceText}. La première heure est offerte, sans abonnement : vous payez à la séance.`,
    },
    {
      q: "Mon enfant a perdu des points en maths depuis le collège, est-ce normal ?",
      a: "C'est fréquent. La Seconde demande un raisonnement rédigé et avance plus vite que la 3ème. Une baisse au premier trimestre se rattrape bien si on identifie vite les chapitres fragiles, souvent le calcul littéral, les fractions ou les équations.",
    },
    {
      q: "Les probabilités conditionnelles sont-elles au programme de Seconde ?",
      a: "Oui, depuis la rentrée 2026. La notion de probabilité conditionnelle et les arbres de probabilité sont introduits en Seconde. Ils étaient étudiés en Première avant cette date.",
    },
    {
      q: "Combien d'heures de cours particuliers faut-il par semaine ?",
      a: "Une heure par semaine convient à la plupart des élèves de Seconde. On peut ajouter une séance avant un contrôle ou pendant les vacances. Rien n'est imposé : vous réservez séance par séance.",
    },
    {
      q: "La visio est-elle adaptée à un élève de Seconde ?",
      a: "Oui, à condition d'avoir un ordinateur ou une tablette et un endroit calme. Le prof voit l'élève écrire en direct sur le tableau partagé et corrige au fur et à mesure. La première heure offerte permet de vérifier que le format convient.",
    },
  ],
  sources: [
    {
      label: "Programme de mathématiques de Seconde, Bulletin officiel n° 14 du 2 avril 2026",
      href: "https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602914A",
    },
    {
      label: "Présentation des nouveaux programmes de lycée, académie de Normandie",
      href: "https://mathematiques.ac-normandie.fr/IMG/pdf/nouveaux_programmes_lyce_es_r26_pre_sentation_ens.pdf",
    },
  ],
};

export const premierePage: LevelPageData = {
  path: "/cours-maths-premiere",
  name: "Cours de maths en Première",
  priceLevel: "Lycée",
  title: "Cours de maths en Première : épreuve anticipée et spé",
  metaDescription: `Préparer l'épreuve anticipée de maths du 21 juin 2027 et la spécialité avec un prof de grande école. Visio ou domicile, dès ${lycee.visio}€/h, 1ère heure offerte.`,
  heroTitle: "Cours particuliers de maths",
  heroHighlight: "en Première",
  heroText: `L'épreuve anticipée de maths a lieu le 21 juin 2027, sans calculatrice. On la prépare chaque semaine, avec ou sans la spécialité. Dès ${lycee.visio}€/h, première heure offerte.`,
  profNames: ["Nolann Lagoutte", "Andy Ta", "Achille Glorieux", "Oscar Loisel"],
  ...dates,
  keyPoints: ["Épreuve anticipée du 21 juin 2027", "Avec ou sans la spécialité", "Visio ou à domicile"],
  sections: [
    {
      title: "Comment préparer l'épreuve anticipée de maths en Première ?",
      paragraphs: [
        "Il faut travailler trois choses : le calcul sans calculatrice, un peu chaque semaine, la rédaction des réponses, et des sujets complets en 2 heures à partir du printemps. C'est l'objet de nos cours de Première, en visio partout en France ou à domicile.",
        "L'épreuve concerne tous les élèves de la voie générale et de la voie technologique, y compris ceux qui n'ont pas pris la spécialité maths. Pour eux, c'est la seule épreuve écrite de maths du bac.",
      ],
    },
    {
      title: "À quoi ressemble l'épreuve de juin 2027 ?",
      paragraphs: ["Elle a été modifiée par une note de service de septembre 2026. L'essentiel :"],
      bullets: [
        { label: "Date", text: "lundi 21 juin 2027, de 8 h à 10 h." },
        { label: "Durée et coefficient", text: "2 heures, coefficient 2, calculatrice interdite." },
        { label: "Première partie, sur 6 points", text: "des questions d'automatismes à réponses courtes. Il n'y a plus de QCM." },
        { label: "Seconde partie, sur 14 points", text: "deux ou trois exercices indépendants." },
        { label: "Rédaction", text: "la maîtrise de la langue compte pour 2 points sur 20." },
      ],
      link: {
        href: "/actualites/epreuve-anticipee-maths-premiere-ce-qui-change-juin-2027",
        label: "Tout ce qui change pour l'épreuve de juin 2027",
      },
    },
    {
      title: "Que travaille-t-on en spécialité maths en Première ?",
      paragraphs: [
        "La spécialité représente 4 heures par semaine et prépare directement la Terminale. Le programme, revu à la rentrée 2026, couvre :",
      ],
      bullets: [
        { label: "Algèbre", text: "second degré, suites arithmétiques et géométriques." },
        { label: "Analyse", text: "dérivation, variations, fonction exponentielle, trigonométrie." },
        { label: "Géométrie", text: "produit scalaire, géométrie repérée." },
        { label: "Probabilités", text: "indépendance, probabilités conditionnelles, variables aléatoires." },
      ],
    },
    {
      title: "Et sans la spécialité maths ?",
      paragraphs: [
        "L'élève suit des maths intégrées à l'enseignement scientifique : analyse de données, probabilités, phénomènes d'évolution. Le sujet de l'épreuve est différent de celui de la spécialité, mais la partie automatismes demande la même aisance en calcul.",
        "Ces élèves ont moins d'heures de maths dans la semaine, donc moins d'occasions de s'entraîner. Une séance régulière suffit souvent à garder la main.",
      ],
    },
    {
      title: "Faut-il garder la spécialité maths en Terminale ?",
      paragraphs: [
        "À la fin de la Première, on garde deux spécialités sur trois. Garder les maths compte pour les prépas scientifiques et ECG, les écoles d'ingénieurs et beaucoup de licences scientifiques ou d'économie. En l'abandonnant, un élève peut encore prendre l'option maths complémentaires en Terminale.",
      ],
      link: { href: "/cours-maths-terminale", label: "Les maths en Terminale : spécialité, expertes et complémentaires" },
    },
  ],
  priceTitle: "Combien coûte un cours de maths en Première ?",
  faqs: [
    {
      q: "Quelle est la date de l'épreuve anticipée de maths 2027 ?",
      a: "L'épreuve a lieu le lundi 21 juin 2027, de 8 h à 10 h, pour tous les élèves de Première générale et technologique.",
    },
    {
      q: "Y a-t-il encore un QCM à l'épreuve de maths de Première ?",
      a: "Non. À partir de juin 2027, la partie automatismes est faite de questions à réponses courtes : l'élève écrit lui-même son résultat. Cette partie compte pour 6 points sur 20.",
    },
    {
      q: "A-t-on droit à la calculatrice à l'épreuve anticipée de maths ?",
      a: "Non, la calculatrice est interdite pendant toute l'épreuve. C'est pour cela que nous travaillons le calcul à la main à chaque séance.",
    },
    {
      q: "Quand commencer à préparer l'épreuve de maths de Première ?",
      a: "Le plus simple est de commencer pendant l'année, avec un peu de calcul chaque semaine, puis des sujets complets au printemps. Commencer en janvier laisse environ cinq mois, ce qui permet encore de reprendre des lacunes de Seconde.",
    },
    {
      q: "Donnez-vous des cours aux élèves qui n'ont pas la spécialité maths ?",
      a: "Oui. Ils passent aussi l'épreuve anticipée, avec un sujet adapté à leur enseignement. Le prof travaille sur leur programme et sur les automatismes communs à tous les élèves.",
    },
    {
      q: "Combien coûte un cours particulier de maths en Première ?",
      a: `${lyceePriceText}. La première heure est offerte et il n'y a pas d'abonnement.`,
    },
  ],
  sources: [
    {
      label: "Épreuve anticipée de mathématiques, note de service, Bulletin officiel spécial n° 4 de septembre 2026",
      href: "https://www.education.gouv.fr/bo/2026/Special4/MENE2622640N",
    },
    {
      label: "Programme de spécialité mathématiques de Première, Bulletin officiel n° 14 du 2 avril 2026",
      href: "https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602917A",
    },
    calendrier,
  ],
};

export const terminalePage: LevelPageData = {
  path: "/cours-maths-terminale",
  name: "Cours de maths en Terminale",
  priceLevel: "Lycée",
  title: "Cours de maths en Terminale : spé, expertes, bac 2027",
  metaDescription: `Prof de maths pour la Terminale en visio ou à domicile : spécialité, maths expertes, complémentaires, Grand Oral. Dès ${lycee.visio}€/h, 1ère heure offerte.`,
  heroTitle: "Cours particuliers de maths",
  heroHighlight: "en Terminale",
  heroText: `Spécialité, maths expertes ou complémentaires : un prof passé par les concours, en visio partout en France ou à domicile. Dès ${lycee.visio}€/h, première heure offerte.`,
  profNames: ["Marin Delzoppo", "Eliott Prat", "Raphaël Bismuth", "Héloïse Bourgoin"],
  ...dates,
  keyPoints: ["Bac de spécialité les 16 et 17 juin 2027", "Spé, expertes, complémentaires", "Visio ou à domicile"],
  sections: [
    {
      title: "Où trouver un prof de maths pour la Terminale, en visio ou à domicile ?",
      paragraphs: [
        `MathSquads propose des cours de maths de Terminale en visio partout en France, à ${lycee.visio}€/h, et à domicile à Lyon et à Lille (${lycee.lyonLille}€/h) ou à Paris et Colombes (${lycee.paris}€/h). Les profs étudient dans des grandes écoles comme emlyon, l'ESCP, l'EDHEC ou les Mines de Saint-Étienne. La première heure est offerte.`,
        "En Terminale, chaque chapitre s'appuie sur le précédent. Un élève qui n'a pas compris les limites en octobre peine sur les intégrales au printemps. Le premier cours sert à repérer d'où vient le blocage, avant de se lancer dans des exercices type bac.",
      ],
    },
    {
      title: "Quand a lieu l'épreuve de spécialité maths du bac 2027 ?",
      paragraphs: [
        "Les épreuves de spécialité ont lieu les mercredi 16 et jeudi 17 juin 2027, avec des maths de 8 h à 12 h chacun des deux jours. Chaque élève est convoqué à l'une de ces dates. L'épreuve dure 4 heures et pèse un coefficient 16, le plus lourd du bac avec l'autre spécialité.",
        "Les notes du premier et du deuxième trimestre comptent aussi pour Parcoursup, bien avant l'épreuve. C'est pourquoi il vaut mieux ne pas attendre avril pour réagir.",
      ],
      link: {
        href: "/actualites/parcoursup-2027-calendrier-nouveautes-ouverture-17-decembre",
        label: "Le calendrier Parcoursup 2027",
      },
    },
    {
      title: "Que travaille-t-on en Terminale ?",
      paragraphs: [
        "En 2026-2027, la Terminale suit encore l'ancien programme : le nouveau n'arrive qu'à la rentrée 2027. Les annales des dernières années restent donc un bon entraînement.",
      ],
      bullets: [
        { label: "Spécialité maths (6 h par semaine)", text: "suites et limites, continuité, convexité, logarithme, primitives et intégrales, équations différentielles, géométrie dans l'espace, dénombrement, loi binomiale." },
        { label: "Maths expertes (3 h, en plus de la spécialité)", text: "nombres complexes, arithmétique, matrices et graphes." },
        { label: "Maths complémentaires (3 h, sans la spécialité)", text: "fonctions, suites, probabilités et statistiques, utiles en économie, en santé ou en sciences." },
      ],
    },
    {
      title: "Maths expertes : faut-il les prendre pour une prépa ?",
      paragraphs: [
        "L'Onisep recommande l'option maths expertes pour la prépa PCSI, sans la rendre obligatoire. Elle donne de l'avance sur les nombres complexes, l'arithmétique et les matrices, qu'on retrouve en prépa scientifique. Mais une option mal suivie ne doit pas faire baisser la spécialité, qui compte davantage dans le dossier.",
      ],
      link: { href: "/cpge-postbac", label: "Les cours de maths en prépa MPSI, PCSI et ECG" },
    },
    {
      title: "Vous préparez aussi au Grand Oral ?",
      paragraphs: [
        "Oui, quand la question porte sur les maths. L'oral dure 20 minutes, après 20 minutes de préparation, avec un coefficient 8 en voie générale à partir de la session 2027. Le prof aide à choisir une question que l'élève comprend vraiment, puis à l'expliquer clairement à quelqu'un qui ne fait pas de maths.",
      ],
    },
  ],
  priceTitle: "Combien coûte un cours de maths en Terminale ?",
  faqs: [
    {
      q: "Quel est le prix d'un cours de maths en Terminale en visio ?",
      a: `${lycee.visio}€/h, partout en France, avec la première heure offerte. À domicile, comptez ${lycee.lyonLille}€/h à Lyon et à Lille, ${lycee.paris}€/h à Paris, à Colombes et dans les Hauts-de-Seine. Sans abonnement.`,
    },
    {
      q: "Quelle est la date de l'épreuve de spécialité maths au bac 2027 ?",
      a: "Les mercredi 16 et jeudi 17 juin 2027, de 8 h à 12 h en métropole. Votre convocation indique le jour qui vous concerne.",
    },
    {
      q: "Quel est le coefficient de la spécialité maths au bac ?",
      a: "Coefficient 16 pour l'épreuve écrite de spécialité en Terminale, qui dure 4 heures.",
    },
    {
      q: "Peut-on remonter sa moyenne de maths en cours d'année de Terminale ?",
      a: "Oui, si on part du bon endroit. Le prof repère d'abord les notions mal comprises, puis les relie au chapitre en cours. Personne ne peut promettre une note, mais un travail régulier commencé en janvier laisse près de cinq mois avant l'épreuve.",
    },
    {
      q: "Donnez-vous des cours de maths expertes et de maths complémentaires ?",
      a: "Oui, les deux, au même prix que la spécialité, en visio ou à domicile.",
    },
    {
      q: "Puis-je prendre seulement quelques séances avant le bac blanc ?",
      a: "Oui. Il n'y a ni abonnement ni nombre minimum de séances. Vous pouvez réserver deux ou trois cours ciblés sur les chapitres du bac blanc.",
    },
  ],
  sources: [
    calendrier,
    {
      label: "Les épreuves terminales du baccalauréat général, éduscol",
      href: "https://eduscol.education.gouv.fr/5706/les-epreuves-terminales-du-baccalaureat-general",
    },
    {
      label: "Présentation du Grand oral, éduscol",
      href: "https://eduscol.education.gouv.fr/5661/presentation-du-grand-oral",
    },
    prepaPcsi,
  ],
};

/** Bloc prépa de /cpge-postbac : la page garde son en-tête et ses programmes. */
export const prepaPage: LevelPageData = {
  path: "/cpge-postbac",
  name: "Cours de maths en prépa",
  priceLevel: "CPGE / Post-bac",
  title: "Cours de maths en prépa : MPSI, PCSI, ECG et post-bac",
  metaDescription: `Prof de maths pour la prépa MPSI, PCSI, ECG et le post-bac, passé par les concours. En visio ou à domicile, dès ${prepa.visio}€/h, 1ère heure offerte.`,
  heroTitle: "Viser les concours",
  heroHighlight: "les plus exigeants",
  heroText: "",
  profNames: ["Raphaël Soeung", "Eliott Prat", "Marin Delzoppo", "Raphaël Bismuth"],
  datePublished: "2026-08-14",
  dateModified: "2026-12-22",
  dateModifiedDisplay: "22 décembre 2026",
  keyPoints: ["MPSI, PCSI, ECG, licence, BUT, BTS", "Visio ou à domicile"],
  sections: [
    {
      title: "Où trouver un prof de maths pour la prépa ?",
      paragraphs: [
        `MathSquads donne des cours particuliers de maths en prépa MPSI, PCSI et ECG à ${prepa.visio}€/h en visio partout en France, et dès ${prepa.lyonLille}€/h à domicile. Les profs étudient à emlyon, à l'ESCP, à l'EDHEC ou aux Mines de Saint-Étienne. La première heure est offerte, sans abonnement.`,
        "En prépa, le problème est rarement le manque de travail. C'est plutôt un cours appris sans être compris, ou du retard qui s'accumule d'une semaine à l'autre. Une heure avec quelqu'un qui est passé par là aide à décider quoi reprendre et quoi laisser.",
      ],
    },
    {
      title: "Cours de maths en MPSI et PCSI : que travaille-t-on ?",
      paragraphs: [
        "D'après l'Onisep, les maths occupent 12 heures par semaine au premier semestre de MPSI et 10 heures en PCSI. Le prof suit la progression de la classe :",
      ],
      bullets: [
        { label: "Analyse", text: "suites, limites, dérivation, intégration, équations différentielles." },
        { label: "Algèbre", text: "nombres complexes, polynômes, espaces vectoriels, applications linéaires, matrices." },
        { label: "Probabilités", text: "dénombrement, probabilités sur un univers fini, variables aléatoires." },
        { label: "Colles et devoirs", text: "refaire les démonstrations du cours à voix haute, reprendre un DS raté, apprendre à gérer son temps." },
      ],
    },
    {
      title: "Cours de maths en ECG : appliquées ou approfondies ?",
      paragraphs: [
        "En ECG, on choisit entre maths appliquées (8 heures par semaine) et maths approfondies (9 heures). Les maths approfondies vont plus loin dans l'abstraction. Nos profs accompagnent les deux parcours : ils viennent d'écoles de commerce et connaissent les épreuves de l'intérieur.",
        "Le travail porte sur l'algèbre linéaire, l'analyse et les probabilités, avec des exercices tirés d'annales dès que le chapitre est compris.",
      ],
    },
    {
      title: "Quelles sont les dates des concours 2027 ?",
      paragraphs: [
        "Pour les concours d'ingénieurs comme pour la BCE et Ecricome, les inscriptions se terminent le 11 janvier 2027. Vérifiez toujours les dates sur le site du concours avant de vous organiser.",
      ],
      bullets: [
        { label: "Ecricome", text: "écrits du 13 au 15 avril 2027." },
        { label: "CCINP", text: "écrits du 19 au 22 avril 2027." },
        { label: "BCE", text: "écrits du 21 au 28 avril 2027." },
      ],
      link: {
        href: "/actualites/concours-prepa-2027-inscription-scei-avant-11-janvier",
        label: "Le calendrier complet des concours d'ingénieurs",
      },
    },
    {
      title: "Quand commencer les cours particuliers en prépa ?",
      paragraphs: [
        "Dès que deux chapitres de suite restent flous, sans attendre le bulletin. En première année, les vacances de Noël et de février sont de bons moments pour rattraper. En deuxième année, l'hiver sert à combler les trous avant les sujets complets du printemps.",
        "Pour un élève de Terminale admis en prépa, quelques séances en été sur les fonctions, le calcul et la rédaction rendent la rentrée moins brutale.",
      ],
      link: { href: "/cours-maths-terminale", label: "Les cours de maths en Terminale" },
    },
  ],
  priceTitle: "Combien coûte un cours de maths en prépa ?",
  faqs: [
    {
      q: "Combien coûte un cours particulier de maths en prépa ?",
      a: `${prepaPriceText}. La première heure est offerte et vous payez à la séance.`,
    },
    {
      q: "Donnez-vous des cours de maths en prépa ECG ?",
      a: "Oui, en maths appliquées comme en maths approfondies, en première et en deuxième année. Les profs étudient dans des écoles de commerce comme emlyon, l'ESCP et l'EDHEC.",
    },
    {
      q: "Donnez-vous des cours de maths en MPSI et PCSI ?",
      a: "Oui, en visio partout en France et à domicile à Lyon, Lille, Paris et Colombes. Le prof suit la progression de la classe et prépare aussi les colles.",
    },
    {
      q: "La visio fonctionne-t-elle pour des maths de niveau prépa ?",
      a: "Oui. Le prof et l'étudiant écrivent tous les deux sur un tableau blanc partagé, y compris pour les démonstrations longues. C'est aussi le plus simple à caler dans un emploi du temps de prépa, sans trajet.",
    },
    {
      q: "Accompagnez-vous aussi les étudiants en licence, BUT ou BTS ?",
      a: "Oui, au même tarif que la prépa. Le prof travaille à partir des cours et des partiels de l'étudiant.",
    },
  ],
  sources: [
    {
      label: "La prépa MPSI, Onisep",
      href: "https://www.onisep.fr/formation/apres-le-bac-les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-scientifiques/la-prepa-mpsi-mathematiques-physique-et-sciences-de-l-ingenieur",
    },
    prepaPcsi,
    {
      label: "La prépa ECG, Onisep",
      href: "https://www.onisep.fr/formation/apres-le-bac-les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ecg-economique-et-commerciale-generale",
    },
    {
      label: "Concours BCE et Ecricome 2027, Major Prépa",
      href: "https://major-prepa.com/concours/ouverture-des-inscriptions-concours-bce-et-ecricome-2027/",
    },
  ],
};
