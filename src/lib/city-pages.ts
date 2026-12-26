// Contenu des pages locales /cours-maths-paris et /cours-maths-lille, rendues par
// src/components/city/CityPage.tsx. Les profs viennent de src/lib/profs.ts.
//
// Les prix viennent de src/lib/pricing.ts (source unique).

import type { Faq } from "@/lib/faqs";
import { pricingByPlace } from "@/lib/pricing";

export interface PriceTier {
  level: string;
  price: number;
}

export interface CityPageData {
  path: string;
  city: string;
  /** Doit correspondre à `label` dans `cities` de src/lib/profs.ts. */
  profsKey: string;
  profsAdjective: string;
  title: string;
  metaDescription: string;
  ogDescription: string;
  heroTitle: string;
  heroHighlight: string;
  heroText: string;
  datePublished: string;
  dateModified: string;
  dateModifiedDisplay: string;
  sections: { title: string; paragraphs: string[] }[];
  levelsIntro: string;
  levels: { label: string; text: string }[];
  /** Détail par classe : remplace la liste `levels` quand il est renseigné. */
  levelGuides?: { title: string; text: string; more?: string[]; link?: { href: string; label: string } }[];
  onsiteTiers: PriceTier[];
  onlineTiers: PriceTier[];
  faqHeading: string;
  faqs: Faq[];
}

const onlineTiers: PriceTier[] = pricingByPlace("Partout en France").tiers;

export const parisPage: CityPageData = {
  path: "/cours-maths-paris",
  city: "Paris",
  profsKey: "Paris",
  profsAdjective: "parisiens",
  title: "Cours particuliers de maths à Paris dès 25€/h",
  metaDescription:
    "Prof de maths à domicile à Paris ou en visio, de la 6ème à la prépa : Seconde, Première, Terminale spé maths. Dès 25€/h, 1ère heure offerte, sans abonnement.",
  ogDescription:
    "Profs de grandes écoles, du collège à la prépa, à domicile à Paris ou en visio. Dès 25€/h en présentiel. 1ère heure offerte.",
  heroTitle: "Cours particuliers de maths",
  heroHighlight: "à Paris",
  heroText:
    "Des profs de grandes écoles pour progresser en maths, chez vous à Paris ou en visio. Du collège à la prépa, dès 25€/h en présentiel et 20€/h en visio.",
  datePublished: "2026-10-02",
  dateModified: "2026-12-26",
  dateModifiedDisplay: "26 décembre 2026",
  sections: [
    {
      title: "Un prof de maths à domicile à Paris, ou en visio",
      paragraphs: [
        "À Paris, le niveau d'exigence est élevé dès le collège, et la pression monte vite au lycée puis en classe préparatoire. Un élève qui décroche en maths à la rentrée peut se retrouver dépassé en quelques semaines, et le rythme des établissements parisiens laisse peu de temps pour rattraper seul.",
        "MathSquads propose des cours particuliers de maths à Paris en présentiel, à votre domicile ou dans un lieu adapté, et en visio pour les créneaux serrés. Vous pouvez passer de l'un à l'autre d'une séance à la suivante, avec le même prof.",
      ],
    },
    {
      title: "Soutien scolaire en maths ou préparation d'un objectif",
      paragraphs: [
        "Certains élèves ont besoin de soutien scolaire : reprendre un chapitre mal compris, refaire les exercices du cours, retrouver confiance avant le prochain contrôle. D'autres suivent bien et visent plus haut : une mention au Bac, un dossier Parcoursup solide, une place en prépa.",
        "Le travail n'est pas le même. Le premier échange sert donc à cerner le niveau, le programme suivi et l'objectif. Nos profs s'adaptent ensuite au rythme de l'établissement, que l'élève soit scolarisé dans un grand lycée du Quartier latin, à Janson-de-Sailly, à Condorcet ou dans un établissement de quartier.",
      ],
    },
    {
      title: "Des profs de l'ESCP, passés par les concours",
      paragraphs: [
        "Nos profs parisiens étudient à l'ESCP business school, dont l'histoire est liée à Paris. Ils sont passés par la classe préparatoire et par la pression des concours : ils savent précisément ce qu'on attend d'un élève, et comment le dire simplement.",
        "Si le courant ne passe pas, nous vous proposons un autre prof sans discussion.",
      ],
    },
    {
      title: "Où ont lieu les cours : Paris, Levallois-Perret, Neuilly, Boulogne",
      paragraphs: [
        "Le prof se déplace dans les arrondissements du centre comme dans les 15e, 16e ou 17e, et dans les communes limitrophes : Levallois-Perret, Neuilly-sur-Seine ou Boulogne-Billancourt. Indiquez votre adresse dans le formulaire : nous vous confirmons le déplacement avant la première séance.",
        "Si aucun créneau à domicile ne convient, la visio prend le relais, avec un tableau blanc partagé sur lequel le prof et l'élève écrivent tous les deux.",
      ],
    },
    {
      title: "Comment se passe le premier cours ?",
      paragraphs: [
        "Vous remplissez le formulaire de réservation, en deux minutes environ. Nous vous rappelons sous 24 h pour comprendre le besoin de l'élève : sa classe, ses dernières notes, ce qui bloque, l'objectif de l'année.",
        "Nous vous proposons ensuite le prof adapté, et la première heure a lieu. Elle est offerte et sans engagement : si elle ne vous convient pas, vous ne payez rien.",
      ],
    },
    {
      title: "Combien coûte un cours particulier de maths à Paris ?",
      paragraphs: [
        "En présentiel à Paris, un cours particulier de maths coûte 25€/h au collège, 30€/h au lycée et 35€/h en CPGE et post-bac. En visio, comptez 20€/h au collège et au lycée, 25€/h en prépa. La première heure est offerte.",
        "Pas d'abonnement, pas de frais cachés : vous payez à la séance et vous arrêtez quand vous le souhaitez. Pour un lycéen qui prend une heure par semaine à domicile, cela représente 120€ pour quatre séances.",
      ],
    },
  ],
  levelsIntro: "Quel que soit le niveau, le cours est construit autour de l'élève :",
  levels: [
    {
      label: "Collège (6ème à 3ème)",
      text: "reprise des bases, calcul, géométrie, préparation au Brevet.",
    },
    {
      label: "Lycée (Seconde à Terminale)",
      text: "spécialité maths, maths expertes et complémentaires, Bac et Grand Oral.",
    },
    {
      label: "Prépa CPGE & post-bac",
      text: "MPSI, PCSI, ECG, entraînement aux colles et aux concours.",
    },
  ],
  levelGuides: [
    {
      title: "Cours de maths au collège à Paris (6ème à 3ème)",
      text: "Fractions, calcul littéral, équations, géométrie : les bases posées au collège servent dans tout le programme du lycée. On reprend ce qui n'est pas acquis et on prépare le Brevet en 3ème.",
      link: {
        href: "/actualites/brevet-2027-dates-epreuves-maths-28-juin-matin",
        label: "Les dates du Brevet 2027",
      },
    },
    {
      title: "Cours de maths en Seconde à Paris",
      text: "C'est l'année où beaucoup d'élèves voient leurs notes baisser : le rythme accélère et on attend un raisonnement rédigé, pas seulement un résultat. On travaille les fonctions, les vecteurs, les probabilités et la méthode, pour choisir ensuite ses spécialités en connaissance de cause.",
      more: [
        "Un cours de maths de Seconde à Paris coûte 30€/h à domicile et 20€/h en visio, et la première heure est offerte. Une heure par semaine convient à la plupart des élèves : on revoit le chapitre en cours, l'élève refait seul un exercice donné au lycée, puis on corrige ensemble la rédaction.",
        "Un nouveau programme s'applique depuis la rentrée 2026. Les probabilités conditionnelles et les arbres, vus en Première jusqu'ici, arrivent dès la Seconde : les cours et les annales d'un grand frère ou d'une grande sœur ne suffisent plus.",
        "Vient ensuite le choix des spécialités. Le prof vous dit franchement si l'élève peut suivre la spécialité maths, et ce qu'il doit rattraper avant d'entrer en Première.",
      ],
      link: {
        href: "/cours-maths-seconde",
        label: "Le programme de maths de Seconde en détail",
      },
    },
    {
      title: "Cours de maths en Première à Paris",
      text: "Spécialité maths ou non, tous les élèves de Première passent l'épreuve anticipée de maths le 21 juin 2027, sans calculatrice. On entraîne les automatismes chaque semaine et on soigne la rédaction, qui rapporte désormais des points.",
      link: {
        href: "/actualites/epreuve-anticipee-maths-premiere-ce-qui-change-juin-2027",
        label: "Ce qui change pour l'épreuve anticipée de maths",
      },
    },
    {
      title: "Cours de maths en Terminale à Paris : spé maths, expertes, complémentaires",
      text: "En spécialité maths : suites, limites, dérivation, intégrales, géométrie dans l'espace et probabilités, avec des exercices type Bac corrigés ensemble et la préparation du Grand Oral. En maths expertes : nombres complexes, arithmétique, matrices. En maths complémentaires : les notions utiles pour la suite d'études visée.",
      more: [
        "Un cours de maths de Terminale à Paris coûte 30€/h à domicile et 20€/h en visio, et la première heure est offerte. Nos profs parisiens sont passés par la classe préparatoire : ils connaissent le niveau attendu après le bac, pas seulement celui de l'épreuve.",
        "L'épreuve de spécialité a lieu les 16 et 17 juin 2027 : 4 heures, coefficient 16. Les notes des deux premiers trimestres comptent aussi pour Parcoursup. On consolide donc les chapitres de l'automne pendant l'hiver, puis on passe aux sujets complets au printemps.",
        "Les maths expertes ajoutent 3 heures par semaine à la spécialité. Pour un élève qui vise une prépa scientifique, on travaille les deux, avec une priorité : la spécialité, qui compte davantage dans le dossier.",
      ],
      link: {
        href: "/actualites/parcoursup-2027-calendrier-nouveautes-ouverture-17-decembre",
        label: "Le calendrier Parcoursup 2027",
      },
    },
    {
      title: "Cours de maths en prépa et post-bac à Paris",
      text: "MPSI, PCSI, ECG, licence : le travail porte sur la méthode, les exercices type concours et la préparation aux colles. L'objectif est de tenir le rythme sans accumuler de retard d'un chapitre à l'autre.",
      link: {
        href: "/actualites/concours-prepa-2027-inscription-scei-avant-11-janvier",
        label: "Les dates d'inscription aux concours 2027",
      },
    },
  ],
  onsiteTiers: pricingByPlace("Paris").tiers,
  onlineTiers,
  faqHeading: "Questions fréquentes : cours de maths à Paris",
  faqs: [
    {
      q: "Combien coûtent les cours de maths à Paris ?",
      a: "En présentiel à Paris, les cours coûtent 25€/h au collège, 30€/h au lycée et 35€/h en CPGE et post-bac. En visio, comptez 20€/h au collège et au lycée, 25€/h en prépa. Pas d'abonnement ni de frais cachés, et la première heure est offerte.",
    },
    {
      q: "Les profs se déplacent-ils à domicile à Paris et en proche banlieue ?",
      a: "Oui. Les cours en présentiel ont lieu à votre domicile ou dans un lieu adapté, dans Paris et les communes limitrophes comme Levallois-Perret, Neuilly-sur-Seine ou Boulogne-Billancourt. Si votre emploi du temps est serré, vous pouvez passer en visio d'une séance à l'autre.",
    },
    {
      q: "Qui sont les profs de maths à Paris ?",
      a: "Ce sont des étudiants de l'ESCP business school, passés par la classe préparatoire et les concours. Leurs profils, leur école et leur spécialité sont détaillés sur la page de l'équipe.",
    },
    {
      q: "Pour quels niveaux donnez-vous des cours à Paris ?",
      a: "Du collège (6ème à 3ème) au lycée (Seconde à Terminale, spécialité maths, maths expertes), jusqu'aux classes préparatoires (MPSI, PCSI, ECG…) et au post-bac.",
    },
    {
      q: "Proposez-vous des cours de maths expertes en Terminale à Paris ?",
      a: "Oui. Nos profs accompagnent les élèves de Terminale en spécialité maths, en maths expertes et en maths complémentaires, à domicile à Paris (30€/h) ou en visio (20€/h).",
    },
    {
      q: "Comment trouver un prof de maths pour un élève de Seconde à Paris ?",
      a: "Indiquez la classe, le lycée et ce qui bloque dans le formulaire de réservation. Nous vous rappelons sous 24 h et vous proposons un prof, à domicile à Paris (30€/h) ou en visio (20€/h). La première heure est offerte : elle sert à vérifier que le prof convient à l'élève.",
    },
    {
      q: "Quand commencer les cours de maths en Terminale à Paris ?",
      a: "Dès qu'un chapitre ne passe plus, sans attendre le printemps. Les notes des deux premiers trimestres comptent pour Parcoursup et l'épreuve de spécialité a lieu les 16 et 17 juin 2027. Un travail régulier commencé en janvier laisse près de cinq mois avant l'épreuve.",
    },
    {
      q: "La première heure est-elle vraiment gratuite ?",
      a: "Oui. La première séance est 100% offerte et sans engagement. Si elle ne vous convient pas, vous ne payez rien et vous êtes libre d'arrêter.",
    },
    {
      q: "Puis-je changer de prof si le courant ne passe pas ?",
      a: "Oui, sans difficulté. Dites-nous ce qui ne convient pas et nous vous proposons un autre prof rapidement.",
    },
    {
      q: "Comment réserver un cours de maths à Paris ?",
      a: "Remplissez le formulaire de réservation sur la page tarifs, ou écrivez-nous à lamathsquad@gmail.com. Nous vous répondons sous 24h pour organiser la première heure.",
    },
  ],
};

export const lillePage: CityPageData = {
  path: "/cours-maths-lille",
  city: "Lille",
  profsKey: "Lille",
  profsAdjective: "lillois",
  title: "Cours particuliers de maths à Lille dès 20€/h",
  metaDescription:
    "Prof de maths à domicile à Lille et dans la métropole (Villeneuve-d'Ascq, Marcq, La Madeleine) ou en visio. Du collège à la prépa, dès 20€/h, 1ère heure offerte.",
  ogDescription:
    "Profs de grandes écoles, du collège à la prépa, à domicile à Lille ou en visio. Dès 20€/h. 1ère heure offerte.",
  heroTitle: "Cours particuliers de maths",
  heroHighlight: "à Lille",
  heroText:
    "Des profs de l'EDHEC pour progresser en maths, chez vous à Lille ou en visio. Du collège à la prépa, dès 20€/h, première heure offerte.",
  datePublished: "2026-10-02",
  dateModified: "2026-12-21",
  dateModifiedDisplay: "21 décembre 2026",
  sections: [
    {
      title: "Où trouver un prof de maths à domicile à Lille ?",
      paragraphs: [
        "MathSquads envoie un prof de maths chez vous à Lille et dans la métropole, du collège à la prépa, dès 20€/h au collège et 25€/h au lycée. La première heure est offerte, sans abonnement. Le même prof peut aussi faire cours en visio.",
        "Les maths sont la matière qui pèse le plus sur l'orientation, et beaucoup d'élèves lillois décrochent sans que personne ne s'en aperçoive avant le premier trimestre. Un cours particulier régulier remet de l'ordre : on reprend ce qui n'a pas été compris, on avance au rythme de l'élève et on prépare les contrôles.",
        "Nos profs interviennent à Lille (Vieux-Lille, Vauban, Wazemmes, Lille-Centre) comme dans la métropole : Villeneuve-d'Ascq, Marcq-en-Barœul, La Madeleine, Roubaix ou Tourcoing.",
      ],
    },
    {
      title: "Qui sont les profs de maths à Lille ?",
      paragraphs: [
        "Nos profs lillois étudient à l'EDHEC business school, qui compte un campus à Lille. Ils ont eux-mêmes préparé les concours et connaissent la méthode qui fonctionne : comprendre avant de mémoriser, s'entraîner sur des exercices progressifs, corriger ses erreurs.",
        "Avant le premier cours, nous échangeons pour comprendre le niveau et l'objectif de l'élève, puis nous choisissons le prof le plus adapté. Vous pouvez en changer à tout moment si le courant ne passe pas.",
      ],
    },
    {
      title: "Vos profs suivent-ils le programme de mon lycée ?",
      paragraphs: [
        "Nos profs suivent le programme de l'établissement de l'élève, qu'il soit scolarisé à Faidherbe, à Baggio, à Gaston Berger, à Montebello ou ailleurs dans la métropole. Pour les étudiants en classe préparatoire, l'accent est mis sur la méthode, l'entraînement type concours et les colles.",
      ],
    },
    {
      title: "Comment se passe le premier cours ?",
      paragraphs: [
        "Vous remplissez le formulaire de réservation en deux minutes environ. Nous vous rappelons sous 24 h pour comprendre le besoin de l'élève : sa classe, ses dernières notes, ce qui bloque, l'objectif de l'année. Nous proposons ensuite le prof adapté.",
        "La première heure est offerte et sans engagement : si elle ne vous convient pas, vous ne payez rien.",
      ],
    },
    {
      title: "Combien coûte un cours de maths à Lille ?",
      paragraphs: [
        "Vous payez à la séance, sans abonnement ni frais cachés, et vous annulez quand vous le souhaitez. À Lille, les cours en présentiel coûtent 20€/h au collège, 25€/h au lycée et 30€/h en CPGE et post-bac. En visio, comptez 20€/h au collège et au lycée, 25€/h en prépa. La première heure est offerte.",
      ],
    },
  ],
  levelsIntro: "Quel que soit le niveau, le cours est construit autour de l'élève :",
  levels: [
    {
      label: "Collège (6ème à 3ème)",
      text: "reprise des bases, calcul, géométrie, préparation au Brevet.",
    },
    {
      label: "Lycée (Seconde à Terminale)",
      text: "spécialité maths, maths expertes et complémentaires, Bac et Grand Oral.",
    },
    {
      label: "Prépa CPGE & post-bac",
      text: "MPSI, PCSI, ECG, entraînement aux colles et aux concours.",
    },
  ],
  levelGuides: [
    {
      title: "Cours de maths au collège à Lille",
      text: "Calcul, fractions, équations, géométrie : on comble les trous avant qu'ils ne gênent au lycée, et on prépare le Brevet en 3ème.",
      link: { href: "/actualites/brevet-2027-dates-epreuves-maths-28-juin-matin", label: "Les dates du Brevet 2027" },
    },
    {
      title: "Cours de maths en Seconde et en Première à Lille",
      text: "La Seconde décide des spécialités, la Première se termine par l'épreuve anticipée de maths du 21 juin 2027, sans calculatrice et pour tous les élèves. On travaille les automatismes et la rédaction chaque semaine.",
      link: { href: "/actualites/epreuve-anticipee-maths-premiere-ce-qui-change-juin-2027", label: "L'épreuve anticipée de maths expliquée" },
    },
    {
      title: "Cours de maths en Terminale à Lille",
      text: "Spécialité maths, maths expertes ou complémentaires : exercices type Bac corrigés ensemble, préparation du Grand Oral et d'un dossier Parcoursup solide.",
      link: { href: "/actualites/parcoursup-2027-calendrier-nouveautes-ouverture-17-decembre", label: "Le calendrier Parcoursup 2027" },
    },
    {
      title: "Cours de maths en prépa à Lille",
      text: "MPSI, PCSI, ECG : méthode, colles et exercices type concours, pour les étudiants de Faidherbe et des autres prépas de la métropole.",
      link: { href: "/actualites/concours-prepa-2027-inscription-scei-avant-11-janvier", label: "Les inscriptions aux concours 2027" },
    },
  ],
  onsiteTiers: pricingByPlace("Lyon & Lille").tiers,
  onlineTiers,
  faqHeading: "Questions fréquentes : cours de maths à Lille",
  faqs: [
    {
      q: "Combien coûtent les cours de maths à Lille ?",
      a: "En présentiel à Lille, les cours coûtent 20€/h au collège, 25€/h au lycée et 30€/h en CPGE et post-bac. En visio, comptez 20€/h au collège et au lycée, 25€/h en prépa. Pas d'abonnement ni de frais cachés, et la première heure est offerte.",
    },
    {
      q: "Les profs se déplacent-ils à domicile à Lille ?",
      a: "Oui. Les cours en présentiel ont lieu à votre domicile ou dans un lieu adapté, à Lille et dans la métropole. Vous pouvez aussi alterner avec des séances en visio.",
    },
    {
      q: "Qui sont les profs de maths à Lille ?",
      a: "Ce sont des étudiants de l'EDHEC business school, passés par la classe préparatoire et les concours. Leurs profils, leur école et leur spécialité sont détaillés sur la page de l'équipe.",
    },
    {
      q: "Pour quels niveaux donnez-vous des cours à Lille ?",
      a: "Du collège (6ème à 3ème) au lycée (Seconde à Terminale, spécialité maths, maths expertes), jusqu'aux classes préparatoires (MPSI, PCSI, ECG…) et au post-bac.",
    },
    {
      q: "La première heure est-elle vraiment gratuite ?",
      a: "Oui. La première séance est 100% offerte et sans engagement. Si elle ne vous convient pas, vous ne payez rien et vous êtes libre d'arrêter.",
    },
    {
      q: "Puis-je changer de prof si le courant ne passe pas ?",
      a: "Oui, sans difficulté. Dites-nous ce qui ne convient pas et nous vous proposons un autre prof rapidement.",
    },
    {
      q: "Comment réserver un cours de maths à Lille ?",
      a: "Remplissez le formulaire de réservation sur la page tarifs, ou écrivez-nous à lamathsquad@gmail.com. Nous vous répondons sous 24h pour organiser la première heure.",
    },
  ],
};

export const colombesPage: CityPageData = {
  path: "/cours-maths-colombes",
  city: "Colombes",
  profsKey: "Paris",
  profsAdjective: "d'Île-de-France",
  title: "Cours particuliers de maths à Colombes dès 25€/h",
  metaDescription:
    "Prof de maths à domicile à Colombes, Bois-Colombes, La Garenne-Colombes et Asnières, ou en visio. Du collège à la prépa, dès 25€/h, 1ère heure offerte, sans abonnement.",
  ogDescription:
    "Cours particuliers de maths à Colombes et dans les Hauts-de-Seine, à domicile ou en visio. Profs de grandes écoles, 1ère heure offerte.",
  heroTitle: "Cours particuliers de maths",
  heroHighlight: "à Colombes",
  heroText:
    "MathSquads donne des cours particuliers de maths à domicile à Colombes et dans les communes voisines, ou en visio. Du collège à la prépa, dès 25€/h en présentiel et 20€/h en visio, première heure offerte.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  dateModifiedDisplay: "21 décembre 2026",
  sections: [
    {
      title: "Où trouver un prof de maths à domicile à Colombes ?",
      paragraphs: [
        "MathSquads envoie un prof de maths à votre domicile à Colombes, du collège à la prépa, dès 25€/h. La première heure est offerte et il n'y a pas d'abonnement. Si un créneau à domicile ne convient pas, le même prof fait cours en visio.",
        "MathSquads a été cofondé par Eliott Prat et Marin Delzoppo, étudiants à emlyon business school. Les profs sont des étudiants de grandes écoles (ESCP, emlyon, EDHEC) passés par la classe préparatoire.",
      ],
    },
    {
      title: "Dans quelles communes autour de Colombes les profs se déplacent-ils ?",
      paragraphs: [
        "Les cours à domicile ont lieu à Colombes et dans les communes voisines des Hauts-de-Seine : Bois-Colombes, La Garenne-Colombes, Asnières-sur-Seine, Courbevoie, Nanterre et Gennevilliers. Indiquez votre adresse dans le formulaire : nous vous confirmons le déplacement avant la première séance.",
        "Plus loin, ou pour les semaines chargées, la visio prend le relais avec un tableau blanc partagé sur lequel le prof et l'élève écrivent tous les deux.",
      ],
    },
    {
      title: "Soutien scolaire ou objectif précis : qu'est-ce qui change ?",
      paragraphs: [
        "Un élève qui décroche a besoin de reprendre le chapitre mal compris, de refaire les exercices et de retrouver confiance avant le prochain contrôle. Un élève qui suit bien vise plutôt une mention au Bac, un bon dossier Parcoursup ou une place en prépa.",
        "Le premier échange sert donc à cerner la classe, les dernières notes et l'objectif. Le prof suit ensuite le rythme de l'établissement, que l'élève soit au lycée Guy-de-Maupassant à Colombes, au lycée Albert-Camus à Bois-Colombes ou ailleurs.",
      ],
    },
    {
      title: "Comment se passe le premier cours ?",
      paragraphs: [
        "Vous remplissez le formulaire de réservation en deux minutes environ, ou vous appelez directement. Nous vous rappelons sous 24 h pour comprendre le besoin de l'élève, puis nous vous proposons le prof adapté.",
        "La première heure est offerte et sans engagement : si elle ne vous convient pas, vous ne payez rien.",
      ],
    },
    {
      title: "Combien coûte un cours particulier de maths à Colombes ?",
      paragraphs: [
        "À domicile à Colombes, un cours particulier de maths coûte 25€/h au collège, 30€/h au lycée et 35€/h en CPGE et post-bac. En visio, comptez 20€/h au collège et au lycée, 25€/h en prépa. La première heure est offerte.",
        "Vous payez à la séance, sans abonnement ni frais d'inscription, et vous arrêtez quand vous le souhaitez. Pour un lycéen qui prend une heure par semaine à domicile, cela représente 120€ pour quatre séances.",
      ],
    },
  ],
  levelsIntro: "Quel que soit le niveau, le cours est construit autour de l'élève :",
  levels: [],
  levelGuides: [
    {
      title: "Cours de maths au collège à Colombes (6ème à 3ème)",
      text: "Fractions, calcul littéral, équations, géométrie : on reprend ce qui n'est pas acquis et on prépare le Brevet en 3ème.",
      link: {
        href: "/actualites/brevet-2027-dates-epreuves-maths-28-juin-matin",
        label: "Les dates du Brevet 2027",
      },
    },
    {
      title: "Cours de maths en Seconde à Colombes",
      text: "Le rythme accélère et on attend un raisonnement rédigé. On travaille les fonctions, les vecteurs, les probabilités et la méthode, pour choisir ensuite ses spécialités en connaissance de cause.",
    },
    {
      title: "Cours de maths en Première à Colombes",
      text: "Tous les élèves de Première passent l'épreuve anticipée de maths le 21 juin 2027, sans calculatrice. On entraîne les automatismes chaque semaine et on soigne la rédaction.",
      link: {
        href: "/actualites/epreuve-anticipee-maths-premiere-ce-qui-change-juin-2027",
        label: "Ce qui change pour l'épreuve anticipée de maths",
      },
    },
    {
      title: "Cours de maths en Terminale à Colombes",
      text: "Spécialité maths, maths expertes ou complémentaires : suites, limites, intégrales, probabilités, exercices type Bac corrigés ensemble et préparation du Grand Oral.",
      link: {
        href: "/actualites/parcoursup-2027-calendrier-nouveautes-ouverture-17-decembre",
        label: "Le calendrier Parcoursup 2027",
      },
    },
    {
      title: "Cours de maths en prépa et post-bac",
      text: "MPSI, PCSI, ECG, licence : méthode, exercices type concours et préparation aux colles, pour tenir le rythme d'un chapitre à l'autre.",
      link: {
        href: "/actualites/concours-prepa-2027-inscription-scei-avant-11-janvier",
        label: "Les dates d'inscription aux concours 2027",
      },
    },
  ],
  onsiteTiers: pricingByPlace("Paris").tiers,
  onlineTiers,
  faqHeading: "Questions fréquentes : cours de maths à Colombes",
  faqs: [
    {
      q: "Combien coûtent les cours de maths à domicile à Colombes ?",
      a: "25€/h au collège, 30€/h au lycée et 35€/h en CPGE et post-bac à domicile. En visio : 20€/h au collège et au lycée, 25€/h en prépa. Pas d'abonnement, et la première heure est offerte.",
    },
    {
      q: "Les profs viennent-ils à Bois-Colombes, La Garenne-Colombes ou Asnières ?",
      a: "Oui. Les profs se déplacent à Colombes et dans les communes voisines : Bois-Colombes, La Garenne-Colombes, Asnières-sur-Seine, Courbevoie, Nanterre et Gennevilliers. Le déplacement est confirmé avant la première séance.",
    },
    {
      q: "Pour quels niveaux donnez-vous des cours à Colombes ?",
      a: "Du collège (6ème à 3ème) au lycée (Seconde à Terminale, spécialité maths, maths expertes et complémentaires), jusqu'aux classes préparatoires (MPSI, PCSI, ECG) et au post-bac.",
    },
    {
      q: "Qui sont les profs ?",
      a: "Des étudiants de grandes écoles (ESCP, emlyon, EDHEC) passés par la prépa et les concours. Leurs profils sont sur la page de l'équipe. Si le courant ne passe pas, nous proposons un autre prof.",
    },
    {
      q: "La première heure est-elle vraiment gratuite ?",
      a: "Oui. La première séance est offerte et sans engagement : si elle ne vous convient pas, vous ne payez rien.",
    },
    {
      q: "Comment réserver un cours de maths à Colombes ?",
      a: "Remplissez le formulaire de la page tarifs, appelez le 07 83 53 57 72 ou écrivez à lamathsquad@gmail.com. Nous répondons sous 24 h.",
    },
  ],
};

export const lyonPage: CityPageData = {
  path: "/cours-maths-lyon",
  city: "Lyon",
  profsKey: "Lyon",
  profsAdjective: "lyonnais",
  title: "Cours particuliers de maths à Lyon dès 20€/h",
  metaDescription:
    "Prof de maths à domicile à Lyon, Villeurbanne, Caluire, Écully ou en visio. Profs d'emlyon et des Mines, du collège à la prépa, dès 20€/h, 1ère heure offerte.",
  ogDescription:
    "Cours particuliers de maths à Lyon, à domicile ou en visio. Profs d'emlyon et des Mines Saint-Étienne, plus de 1 000 cours donnés. 1ère heure offerte.",
  heroTitle: "Cours particuliers de maths",
  heroHighlight: "à Lyon",
  heroText:
    "MathSquads est né à Lyon. Nos profs d'emlyon et des Mines Saint-Étienne donnent des cours de maths à domicile dans toute la métropole, ou en visio. Du collège à la prépa, dès 20€/h, première heure offerte.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  dateModifiedDisplay: "21 décembre 2026",
  sections: [
    {
      title: "Où trouver un prof de maths à domicile à Lyon ?",
      paragraphs: [
        "MathSquads envoie un prof de maths chez vous à Lyon et dans la métropole, du collège à la prépa : 20€/h au collège, 25€/h au lycée, 30€/h en prépa et post-bac. La première heure est offerte et il n'y a pas d'abonnement.",
        "Lyon est la ville où MathSquads a commencé : le service a été cofondé par Eliott Prat et Marin Delzoppo, étudiants à emlyon business school, et l'équipe lyonnaise a déjà donné plus de 1 000 cours de maths.",
      ],
    },
    {
      title: "Dans quels quartiers et quelles communes les profs se déplacent-ils ?",
      paragraphs: [
        "Les cours à domicile ont lieu dans tous les arrondissements de Lyon, de la Presqu'île à la Croix-Rousse, de la Part-Dieu à Gerland, et dans les communes de la métropole : Villeurbanne, Caluire-et-Cuire, Écully, Tassin-la-Demi-Lune, Sainte-Foy-lès-Lyon, Oullins ou Bron. Indiquez votre adresse dans le formulaire : nous vous confirmons le déplacement avant la première séance.",
        "Si les emplois du temps ne collent pas, le même prof fait cours en visio, avec un tableau blanc partagé. Beaucoup d'élèves lyonnais alternent les deux.",
      ],
    },
    {
      title: "Qui sont les profs de maths à Lyon ?",
      paragraphs: [
        "Ce sont des étudiants d'emlyon business school, dont le campus est à Écully, et des Mines Saint-Étienne. Ils sont pour la plupart passés par la classe préparatoire : ils savent ce que le lycée et la prépa attendent, et comment l'expliquer simplement.",
        "Chaque prof est recruté après un entretien et un cours test. Si le courant ne passe pas avec votre enfant, nous en proposons un autre.",
      ],
    },
    {
      title: "Vos profs connaissent-ils les lycées et les prépas lyonnais ?",
      paragraphs: [
        "Oui. Nos profs suivent le rythme de l'établissement, que l'élève soit au lycée du Parc, à Ampère, à Saint-Just, à La Martinière ou ailleurs dans la métropole. Pour les étudiants de prépa, le travail porte sur la méthode, les colles et les exercices type concours.",
      ],
    },
    {
      title: "Comment se passe le premier cours ?",
      paragraphs: [
        "Vous remplissez le formulaire de réservation en deux minutes environ. Nous vous rappelons sous 24 h pour comprendre le besoin de l'élève : sa classe, ses dernières notes, ce qui bloque, l'objectif de l'année. Nous proposons ensuite le prof adapté.",
        "La première heure est offerte et sans engagement : si elle ne vous convient pas, vous ne payez rien.",
      ],
    },
    {
      title: "Combien coûte un cours particulier de maths à Lyon ?",
      paragraphs: [
        "À domicile à Lyon, un cours de maths coûte 20€/h au collège, 25€/h au lycée et 30€/h en CPGE et post-bac. En visio, comptez 20€/h au collège et au lycée, 25€/h en prépa. La première heure est offerte.",
        "Vous payez à la séance, sans abonnement ni frais d'inscription. Pour un lycéen qui prend une heure par semaine à domicile, cela représente 100€ pour quatre séances.",
      ],
    },
  ],
  levelsIntro: "Quel que soit le niveau, le cours est construit autour de l'élève :",
  levels: [],
  levelGuides: [
    {
      title: "Cours de maths au collège à Lyon (6ème à 3ème)",
      text: "On reprend les bases qui manquent (fractions, calcul littéral, équations, géométrie) et on prépare le Brevet en 3ème, avec des sujets des années précédentes.",
      link: { href: "/actualites/brevet-2027-dates-epreuves-maths-28-juin-matin", label: "Les dates du Brevet 2027" },
    },
    {
      title: "Cours de maths en Seconde à Lyon",
      text: "Fonctions, vecteurs, probabilités, et surtout la rédaction d'un raisonnement : c'est l'année où l'écart se creuse, et celle où l'on choisit ses spécialités.",
    },
    {
      title: "Cours de maths en Première à Lyon",
      text: "Tous les élèves de Première passent l'épreuve anticipée de maths le 21 juin 2027, sans calculatrice. On entraîne les automatismes chaque semaine et on soigne la rédaction, qui compte désormais pour 2 points.",
      link: { href: "/actualites/epreuve-anticipee-maths-premiere-ce-qui-change-juin-2027", label: "Ce qui change pour l'épreuve anticipée de maths" },
    },
    {
      title: "Cours de maths en Terminale à Lyon",
      text: "Spécialité maths, maths expertes, maths complémentaires : suites, limites, intégrales, probabilités, sujets type Bac et préparation du Grand Oral.",
      link: { href: "/actualites/parcoursup-2027-calendrier-nouveautes-ouverture-17-decembre", label: "Le calendrier Parcoursup 2027" },
    },
    {
      title: "Cours de maths en prépa à Lyon (MPSI, PCSI, ECG)",
      text: "Méthode, colles, exercices type concours : nos profs sont eux-mêmes passés par la prépa et aident à tenir le rythme d'un chapitre à l'autre.",
      link: { href: "/actualites/concours-prepa-2027-inscription-scei-avant-11-janvier", label: "Les inscriptions aux concours 2027" },
    },
  ],
  onsiteTiers: pricingByPlace("Lyon & Lille").tiers,
  onlineTiers,
  faqHeading: "Questions fréquentes : cours de maths à Lyon",
  faqs: [
    {
      q: "Combien coûtent les cours de maths à domicile à Lyon ?",
      a: "20€/h au collège, 25€/h au lycée et 30€/h en CPGE et post-bac à domicile. En visio : 20€/h au collège et au lycée, 25€/h en prépa. Pas d'abonnement, et la première heure est offerte.",
    },
    {
      q: "Les profs viennent-ils à Villeurbanne, Caluire ou Écully ?",
      a: "Oui. Les profs se déplacent dans tous les arrondissements de Lyon et dans la métropole : Villeurbanne, Caluire-et-Cuire, Écully, Tassin-la-Demi-Lune, Sainte-Foy-lès-Lyon, Oullins, Bron. Le déplacement est confirmé avant la première séance.",
    },
    {
      q: "Qui sont les profs de maths à Lyon ?",
      a: "Des étudiants d'emlyon business school et des Mines Saint-Étienne, passés pour la plupart par la prépa. Leurs profils sont sur la page de l'équipe.",
    },
    {
      q: "Pour quels niveaux donnez-vous des cours à Lyon ?",
      a: "Du collège (6ème à 3ème) au lycée (Seconde à Terminale, spécialité maths, maths expertes et complémentaires), jusqu'aux classes préparatoires (MPSI, PCSI, ECG) et au post-bac.",
    },
    {
      q: "Peut-on alterner domicile et visio ?",
      a: "Oui. Le même prof peut venir chez vous une semaine et faire cours en visio la suivante, avec un tableau blanc partagé.",
    },
    {
      q: "La première heure est-elle vraiment gratuite ?",
      a: "Oui. La première séance est offerte et sans engagement : si elle ne vous convient pas, vous ne payez rien.",
    },
    {
      q: "Comment réserver un cours de maths à Lyon ?",
      a: "Remplissez le formulaire de la page tarifs, appelez le 07 83 53 57 72 ou écrivez à lamathsquad@gmail.com. Nous répondons sous 24 h.",
    },
  ],
};
