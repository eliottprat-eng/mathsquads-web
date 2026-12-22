// Le défi du jour de l'accueil : une question par niveau et par jour, sur 7 jours.
// La première réponse de `choix` est toujours la bonne ; l'affichage les mélange
// (voir ordreDuJour). Vérification : node scripts/check-defis.mts

export const niveauxDefi = ["Collège", "Lycée", "Prépa"] as const;
export type NiveauDefi = (typeof niveauxDefi)[number];

export interface Defi {
  question: string;
  choix: [string, string, string, string];
  explication: string;
}

export const defis: Record<NiveauDefi, Defi[]> = {
  Collège: [
    {
      question: "Un blouson à 100 € augmente de 20 %, puis baisse de 20 %. Il coûte maintenant…",
      choix: ["96 €", "100 €", "104 €", "80 €"],
      explication: "Il monte à 120 €. Puis la baisse de 20 % porte sur 120, pas sur 100 : on retire 24 €. Il reste 96 €.",
    },
    {
      question: "Un stylo et une gomme coûtent 1,10 €. Le stylo coûte 1 € de plus que la gomme. Combien coûte la gomme ?",
      choix: ["5 centimes", "10 centimes", "15 centimes", "1 €"],
      explication: "Si la gomme coûtait 10 centimes, le stylo coûterait 1,10 € et le total ferait 1,20 €. Avec 5 centimes : 1,05 + 0,05 = 1,10 €.",
    },
    {
      question: "On double le côté d'un carré. Son aire est multipliée par…",
      choix: ["4", "2", "8", "3"],
      explication: "Dessine-le : dans le grand carré, on range exactement quatre petits carrés. 2 en largeur, 2 en hauteur.",
    },
    {
      question: "3 chats attrapent 3 souris en 3 minutes. Combien de minutes faut-il à 100 chats pour attraper 100 souris ?",
      choix: ["3", "100", "33", "300"],
      explication: "Chaque chat attrape une souris en 3 minutes. Avec 100 chats en même temps, 100 souris y passent en 3 minutes aussi.",
    },
    {
      question: "Combien font 1/2 + 1/3 ?",
      choix: ["5/6", "2/5", "1/6", "2/6"],
      explication: "On coupe tout en sixièmes : 1/2 vaut 3/6 et 1/3 vaut 2/6. Ensemble, 5/6. On n'additionne jamais les dénominateurs.",
    },
    {
      question: "Un triangle a pour côtés 6, 8 et 10. Il est…",
      choix: ["rectangle", "isocèle", "équilatéral", "impossible à tracer"],
      explication: "6² + 8² = 36 + 64 = 100, et 10² = 100. Pythagore est vérifié : l'angle droit est en face du côté de 10.",
    },
    {
      question: "Combien vaut -3² ?",
      choix: ["-9", "9", "-6", "6"],
      explication: "Sans parenthèses, le carré ne touche que le 3. On calcule 3² = 9, puis on met le signe moins. (-3)², lui, vaut 9.",
    },
  ],
  Lycée: [
    {
      question: "Une maladie touche 1 personne sur 1 000. Le test repère tous les malades, mais se trompe sur 1 % des personnes saines. Ton test est positif. Tu as environ combien de chances d'être malade ?",
      choix: ["9 %", "99 %", "50 %", "1 %"],
      explication: "Sur 1 000 personnes : 1 malade, positif, et environ 10 personnes saines, positives aussi. 1 malade sur 11 positifs, donc environ 9 %.",
    },
    {
      question: "f(x) = x² - 4x + 3. Pour quelle valeur de x est-elle la plus petite ?",
      choix: ["2", "3", "1", "4"],
      explication: "Au creux, la pente est nulle : f'(x) = 2x - 4 = 0, donc x = 2. Comme le point tout en haut de la page.",
    },
    {
      question: "On lance deux dés. Quelle somme sort le plus souvent ?",
      choix: ["7", "6", "8", "12"],
      explication: "7 s'obtient de 6 façons sur 36 : 1+6, 2+5, 3+4, et leurs inverses. Aucune autre somme n'en a autant.",
    },
    {
      question: "Combien vaut 1 + 1/2 + 1/4 + 1/8 + … si on ne s'arrête jamais ?",
      choix: ["2", "l'infini", "1,5", "3"],
      explication: "À chaque étape, on ajoute la moitié de ce qui manque pour arriver à 2. On s'en approche autant qu'on veut, sans jamais le dépasser.",
    },
    {
      question: "ln(a) + ln(b) est égal à…",
      choix: ["ln(ab)", "ln(a + b)", "ln(a) × ln(b)", "ln(a/b)"],
      explication: "Le logarithme transforme les produits en sommes. Il a été inventé pour ça : remplacer des multiplications par des additions.",
    },
    {
      question: "Combien de solutions réelles a l'équation x² + x + 1 = 0 ?",
      choix: ["Aucune", "Une", "Deux", "Une infinité"],
      explication: "Le discriminant vaut 1 - 4 = -3, il est négatif. La parabole passe tout entière au-dessus de l'axe et ne le touche jamais.",
    },
    {
      question: "Quelle est la dérivée de e^(2x) ?",
      choix: ["2e^(2x)", "e^(2x)", "2x·e^(2x)", "e²"],
      explication: "On garde l'exponentielle et on multiplie par la dérivée de l'exposant : celle de 2x, c'est 2.",
    },
  ],
  Prépa: [
    {
      question: "Dans une classe de 23 élèves, la probabilité que deux aient le même anniversaire est d'environ…",
      choix: ["51 %", "6 %", "12 %", "90 %"],
      explication: "Ce qui compte, c'est le nombre de paires : 23 × 22 / 2 = 253. La probabilité que toutes soient différentes tombe à 49 %.",
    },
    {
      question: "La série des 1/n…",
      choix: ["diverge", "converge vers 2", "converge vers ln 2", "converge vers π²/6"],
      explication: "Regroupe : 1/3 + 1/4 dépasse 1/2, de 1/5 à 1/8 aussi, de 1/9 à 1/16 aussi. On ajoute 1/2 à l'infini, donc elle diverge.",
    },
    {
      question: "0,999… avec une infinité de 9, c'est…",
      choix: ["exactement 1", "juste en dessous de 1", "un nombre qui n'existe pas", "1 - 1/10"],
      explication: "C'est la somme de 9/10, 9/100, 9/1000… Une série géométrique de raison 1/10, dont la somme vaut (9/10) / (1 - 1/10) = 1.",
    },
    {
      question: "La limite de (1 + 1/n)ⁿ quand n tend vers l'infini vaut…",
      choix: ["e", "1", "+∞", "0"],
      explication: "C'est une forme indéterminée. On passe au logarithme : n·ln(1 + 1/n) tend vers 1, donc la limite est e¹.",
    },
    {
      question: "A est une matrice carrée non nulle, et A² = 0. Alors A…",
      choix: ["n'est pas inversible", "n'existe pas", "est inversible", "est l'identité"],
      explication: "Si A avait un inverse, on multiplierait A² = 0 par cet inverse et on trouverait A = 0. Contradiction.",
    },
    {
      question: "L'intégrale de sin(x) entre 0 et π vaut…",
      choix: ["2", "0", "1", "π"],
      explication: "Une primitive est -cos(x). On calcule -cos(π) + cos(0) = 1 + 1 = 2. Une arche de sinus a une aire toute ronde.",
    },
    {
      question: "Quel est le rang de la matrice dont les lignes sont (1, 2) et (2, 4) ?",
      choix: ["1", "2", "0", "4"],
      explication: "La deuxième ligne est le double de la première. Une seule ligne apporte de l'information, donc le rang est 1.",
    },
  ],
};

/** Mélange stable : l'ordre dépend du numéro de la question, pas du hasard. */
export const ordreDuJour = (numero: number): number[] =>
  [0, 1, 2, 3].map((i) => (i + (numero * 3 + 1)) % 4);
