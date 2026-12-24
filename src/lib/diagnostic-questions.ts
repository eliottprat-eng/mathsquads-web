// Questions du diagnostic (/diagnostic) : 5 classes, 6 notions chacune.
//
// Règle d'écriture : `choix[0]` est la bonne réponse, et chaque mauvaise réponse
// est le résultat exact d'une erreur classique, nommée au même rang dans `erreurs`.
// C'est ce qui permet de dire à l'élève quelle erreur il fait, pas seulement
// qu'il s'est trompé. Vérification : node scripts/check-diagnostic.mts
//
// Programmes : ceux de l'année 2026-2027 (voir lib/level-pages.ts pour les
// sources). La Terminale change à la rentrée 2027 : relire ses questions.

export const classes = ["college", "seconde", "premiere", "terminale", "prepa"] as const;
export type Classe = (typeof classes)[number];

export interface Question {
  /** Titre court : « Dérivation ». */
  theme: string;
  /** Avec l'article, pour les phrases : « Ça bloque sur la dérivation ». */
  nom: string;
  enonce: string;
  choix: readonly [string, string, string, string];
  /** L'erreur derrière choix[1], choix[2] et choix[3]. */
  erreurs: readonly [string, string, string];
  methode: string;
}

export const questions: Record<Classe, readonly Question[]> = {
  college: [
    {
      theme: "Fractions",
      nom: "les fractions",
      enonce: "Combien font 2/3 + 1/4 ?",
      choix: ["11/12", "3/7", "3/12", "2/12"],
      erreurs: [
        "Tu additionnes les hauts entre eux et les bas entre eux.",
        "Tu trouves bien les douzièmes, mais tu n'adaptes pas les numérateurs.",
        "Tu multiplies au lieu d'additionner.",
      ],
      methode: "On met tout en douzièmes : 2/3 = 8/12 et 1/4 = 3/12. Total : 11/12.",
    },
    {
      theme: "Nombres relatifs",
      nom: "les nombres relatifs",
      enonce: "Combien vaut 5 − (−3) × 2 ?",
      choix: ["11", "16", "−1", "10"],
      erreurs: [
        "Tu calcules de gauche à droite, sans faire la multiplication d'abord.",
        "Tu perds un signe : moins par moins donne plus.",
        "Tu ajoutes le 2 au lieu de multiplier par 2.",
      ],
      methode: "La multiplication d'abord : (−3) × 2 = −6. Puis 5 − (−6) = 5 + 6 = 11.",
    },
    {
      theme: "Calcul littéral",
      nom: "le calcul littéral",
      enonce: "Développe et réduis 3(x − 2) − (x − 5).",
      choix: ["2x − 1", "2x − 11", "2x + 3", "4x − 11"],
      erreurs: [
        "Le moins devant la parenthèse change aussi le signe du 5.",
        "Le 3 multiplie tout ce qu'il y a dans la parenthèse, le 2 aussi.",
        "Tu oublies le moins qui est devant la deuxième parenthèse.",
      ],
      methode: "3x − 6, puis − x + 5. On regroupe : 2x − 1.",
    },
    {
      theme: "Équations",
      nom: "les équations",
      enonce: "5x − 3 = 2x + 9. Combien vaut x ?",
      choix: ["4", "2", "12/7", "9"],
      erreurs: [
        "Pour enlever le − 3, on ajoute 3 des deux côtés. Tu l'as retiré.",
        "Pour enlever 2x à droite, on le retire aussi à gauche. Tu l'as ajouté.",
        "À la fin, 3x = 12 : on divise par 3, on ne retire pas 3.",
      ],
      methode: "On retire 2x et on ajoute 3 des deux côtés : 3x = 12, donc x = 4.",
    },
    {
      theme: "Pythagore",
      nom: "le théorème de Pythagore",
      enonce: "Un triangle rectangle a deux petits côtés de 5 cm et 12 cm. Combien mesure le plus grand ?",
      choix: ["13 cm", "17 cm", "169 cm", "environ 10,9 cm"],
      erreurs: [
        "Tu additionnes les longueurs. Ce sont leurs carrés qu'on additionne.",
        "Tu t'arrêtes au carré : il manque la racine à la fin.",
        "Tu soustrais les carrés. On le fait quand on cherche un petit côté.",
      ],
      methode: "5² + 12² = 25 + 144 = 169, et la racine de 169 est 13.",
    },
    {
      theme: "Pourcentages",
      nom: "les pourcentages",
      enonce: "Un jeu à 40 € est soldé à −15 %. Combien coûte-t-il ?",
      choix: ["34 €", "25 €", "6 €", "46 €"],
      erreurs: [
        "Tu retires 15 €, pas 15 %.",
        "C'est le montant de la remise. On demande le prix à payer.",
        "Tu ajoutes la remise au lieu de la retirer.",
      ],
      methode: "15 % de 40, c'est 6. On retire : 40 − 6 = 34 €.",
    },
  ],

  seconde: [
    {
      theme: "Identités remarquables",
      nom: "les identités remarquables",
      enonce: "Développe (2x − 3)².",
      choix: ["4x² − 12x + 9", "4x² − 9", "4x² + 9", "2x² − 12x + 9"],
      erreurs: [
        "Tu confonds avec (2x − 3)(2x + 3).",
        "Il manque le double produit, celui du milieu.",
        "Le carré porte aussi sur le 2 : (2x)² = 4x².",
      ],
      methode: "(2x)² − 2 × 2x × 3 + 3², soit 4x² − 12x + 9.",
    },
    {
      theme: "Inéquations",
      nom: "les inéquations",
      enonce: "Résous −2x + 6 > 10.",
      choix: ["x < −2", "x > −2", "x < −8", "x < 2"],
      erreurs: [
        "En divisant par un nombre négatif, on retourne le signe.",
        "Tu ajoutes 6 à droite au lieu de le retirer.",
        "4 divisé par −2 donne −2, pas 2.",
      ],
      methode: "−2x > 4. On divise par −2, qui est négatif, donc on retourne le signe : x < −2.",
    },
    {
      theme: "Fonctions",
      nom: "les fonctions",
      enonce: "f(x) = x² − 1. Quels sont les antécédents de 8 ?",
      choix: ["−3 et 3", "3 seulement", "63", "−√7 et √7"],
      erreurs: [
        "(−3)² vaut 9 aussi : il y a deux solutions.",
        "Tu calcules l'image de 8. On cherche les x dont l'image est 8.",
        "Tu retires 1 au lieu de l'ajouter : x² = 8 + 1.",
      ],
      methode: "On cherche x tel que x² − 1 = 8, donc x² = 9. Deux nombres marchent : 3 et −3.",
    },
    {
      theme: "Vecteurs",
      nom: "les vecteurs",
      enonce: "A(1 ; 4) et B(5 ; −2). Quelles sont les coordonnées du vecteur AB ?",
      choix: ["(4 ; −6)", "(−4 ; 6)", "(6 ; 2)", "(4 ; 2)"],
      erreurs: [
        "Tu fais A moins B. C'est l'arrivée moins le départ.",
        "Tu additionnes les coordonnées au lieu de les soustraire.",
        "Tu perds le signe du −2 : c'est −2 − 4.",
      ],
      methode: "Arrivée moins départ : (5 − 1 ; −2 − 4) = (4 ; −6).",
    },
    {
      theme: "Équations de droites",
      nom: "les équations de droites",
      enonce: "Une droite passe par A(0 ; 1) et B(2 ; 7). Quelle est son équation ?",
      choix: ["y = 3x + 1", "y = 6x + 1", "y = (1/3)x + 1", "y = 3x + 7"],
      erreurs: [
        "Tu prends la montée sans la diviser par l'avancée.",
        "Tu divises à l'envers : c'est la montée sur l'avancée.",
        "L'ordonnée à l'origine se lit en x = 0, donc au point A.",
      ],
      methode: "Pente : (7 − 1) / (2 − 0) = 3. En x = 0, y vaut 1. Donc y = 3x + 1.",
    },
    {
      theme: "Probabilités",
      nom: "les probabilités",
      enonce:
        "Dans une classe de 30 élèves, 18 font du sport, dont 6 filles. On choisit un sportif au hasard. Quelle est la probabilité que ce soit une fille ?",
      choix: ["1/3", "1/5", "3/5", "2/3"],
      erreurs: [
        "Tu divises par toute la classe. On choisit seulement parmi les sportifs.",
        "C'est la probabilité d'être sportif, pas celle d'être une fille parmi eux.",
        "C'est la probabilité que ce soit un garçon.",
      ],
      methode: "On ne regarde que les 18 sportifs. 6 sont des filles : 6/18 = 1/3.",
    },
  ],

  premiere: [
    {
      theme: "Évolutions en %",
      nom: "les évolutions en pourcentage",
      enonce: "Un prix augmente de 25 %. Pour revenir au prix de départ, de combien doit-il baisser ?",
      choix: ["20 %", "25 %", "75 %", "80 %"],
      erreurs: [
        "La baisse s'applique à un prix devenu plus grand : ce n'est pas le même pourcentage.",
        "Tu fais 100 − 25. Il faut diviser par 1,25.",
        "0,8 est ce qui reste. La baisse, c'est ce qui manque pour arriver à 1.",
      ],
      methode: "1 / 1,25 = 0,8. Il reste 80 % du prix, donc il baisse de 20 %.",
    },
    {
      theme: "Second degré",
      nom: "le second degré",
      enonce: "Quelles sont les solutions de x² − 5x + 6 = 0 ?",
      choix: ["2 et 3", "−2 et −3", "4 et 6", "Aucune"],
      erreurs: [
        "Tu oublies le moins devant b dans la formule.",
        "Tu divises par a. C'est par 2a.",
        "Le discriminant vaut 25 − 24 = 1. Il est positif, donc il y a deux solutions.",
      ],
      methode: "Le discriminant vaut 1. Les solutions sont (5 − 1) / 2 = 2 et (5 + 1) / 2 = 3.",
    },
    {
      theme: "Suites",
      nom: "les suites",
      enonce: "Une suite géométrique commence à u₀ = 5, de raison 2. Combien vaut u₄ ?",
      choix: ["80", "13", "40", "160"],
      erreurs: [
        "Tu ajoutes la raison. Pour une suite géométrique, on multiplie.",
        "Tu t'arrêtes un rang trop tôt : on part de u₀, pas de u₁.",
        "Tu vas un rang trop loin.",
      ],
      methode: "De u₀ à u₄, on multiplie 4 fois par 2 : 5 × 2⁴ = 5 × 16 = 80.",
    },
    {
      theme: "Dérivation",
      nom: "la dérivation",
      enonce: "f(x) = x³ − 4x. Combien vaut f'(2) ?",
      choix: ["8", "0", "12", "4"],
      erreurs: [
        "Tu calcules f(2). On demande f'(2), donc on dérive d'abord.",
        "Tu oublies de dériver le − 4x : il donne − 4.",
        "Tu recopies − 4x sans le dériver.",
      ],
      methode: "f'(x) = 3x² − 4. En 2 : 3 × 4 − 4 = 8.",
    },
    {
      theme: "Probabilités conditionnelles",
      nom: "les probabilités conditionnelles",
      enonce:
        "Il pleut 4 jours sur 10. S'il pleut, le bus est en retard 1 fois sur 2. Sinon, 1 fois sur 5. Quelle est la probabilité qu'il soit en retard ?",
      choix: ["0,32", "0,70", "0,20", "0,35"],
      erreurs: [
        "Tu additionnes les deux retards sans tenir compte de la météo.",
        "Tu ne suis que la branche « il pleut ». Il reste l'autre.",
        "Tu fais la moyenne des deux, comme s'il pleuvait un jour sur deux.",
      ],
      methode: "On suit les deux branches : 0,4 × 0,5 + 0,6 × 0,2 = 0,20 + 0,12 = 0,32.",
    },
    {
      theme: "Exponentielle",
      nom: "l'exponentielle",
      enonce: "Simplifie (e³)² × e.",
      choix: ["e⁷", "e⁶", "e¹⁰", "2e⁴"],
      erreurs: [
        "e tout seul, c'est e¹. Il ajoute 1 à l'exposant.",
        "(e³)², c'est e puissance 3 × 2, pas 3².",
        "Mettre au carré, ce n'est pas multiplier par 2.",
      ],
      methode: "(e³)² = e⁶. Puis e⁶ × e¹ = e⁷ : on ajoute les exposants.",
    },
  ],

  terminale: [
    {
      theme: "Limites",
      nom: "les limites",
      enonce: "Quelle est la limite de (3x² + x) / (x² − 5) en +∞ ?",
      choix: ["3", "+∞", "1", "0"],
      erreurs: [
        "Tu ne regardes que le numérateur. Le dénominateur grandit aussi vite.",
        "Tu compares les puissances, mais tu oublies le coefficient 3.",
        "Tu ne regardes que le dénominateur.",
      ],
      methode: "On met x² en facteur en haut et en bas : il reste (3 + 1/x) / (1 − 5/x²), qui tend vers 3.",
    },
    {
      theme: "Logarithme",
      nom: "le logarithme",
      enonce: "Résous ln(x) + ln(2) = ln(10).",
      choix: ["x = 5", "x = 8", "x = 20", "x = ln(5)"],
      erreurs: [
        "ln(x) + ln(2), c'est ln(2x), pas ln(x + 2).",
        "2x = 10 : on divise par 2, on ne multiplie pas.",
        "Tu arrives à ln(x) = ln(5). Il reste à enlever le ln des deux côtés.",
      ],
      methode: "ln(2x) = ln(10), donc 2x = 10 et x = 5.",
    },
    {
      theme: "Dérivées composées",
      nom: "les dérivées composées",
      enonce: "Quelle est la dérivée de (2x + 1)³ ?",
      choix: ["6(2x + 1)²", "3(2x + 1)²", "6(2x + 1)³", "12"],
      erreurs: [
        "Il manque la dérivée de l'intérieur, qui vaut 2.",
        "La puissance baisse d'un cran : 3 devient 2.",
        "Tu remplaces l'intérieur par sa dérivée. Il faut le garder et multiplier.",
      ],
      methode: "3 × (2x + 1)² × 2, soit 6(2x + 1)². On dérive l'extérieur, puis l'intérieur.",
    },
    {
      theme: "Intégrales",
      nom: "les intégrales",
      enonce: "Combien vaut l'intégrale de 2x + 1 entre 0 et 3 ?",
      choix: ["12", "6", "9", "21"],
      erreurs: [
        "Tu calcules f(3) − f(0). Il faut d'abord trouver une primitive.",
        "Tu oublies la primitive du 1 : c'est x.",
        "La primitive de 2x est x², pas 2x².",
      ],
      methode: "Une primitive est x² + x. En 3 : 9 + 3 = 12. En 0 : 0. Le résultat est 12.",
    },
    {
      theme: "Loi binomiale",
      nom: "la loi binomiale",
      enonce: "On lance 4 fois une pièce équilibrée. Quelle est la probabilité d'avoir exactement 2 piles ?",
      choix: ["3/8", "1/2", "1/16", "1/4"],
      erreurs: [
        "2 sur 4 est le résultat moyen, pas sa probabilité.",
        "Tu oublies les 6 façons de placer les 2 piles.",
        "Tu comptes les 2 piles, mais pas les 2 faces.",
      ],
      methode: "6 façons de placer les piles, chacune de probabilité 1/16 : 6/16 = 3/8.",
    },
    {
      theme: "Géométrie dans l'espace",
      nom: "la géométrie dans l'espace",
      enonce: "u(1 ; 2 ; −1) et v(3 ; 1 ; 4). Combien vaut leur produit scalaire ?",
      choix: ["1", "9", "(3 ; 2 ; −4)", "10"],
      erreurs: [
        "Tu perds le signe : (−1) × 4 = −4.",
        "Un produit scalaire est un nombre : il reste à additionner.",
        "Tu additionnes toutes les coordonnées au lieu de les multiplier deux à deux.",
      ],
      methode: "1 × 3 + 2 × 1 + (−1) × 4 = 3 + 2 − 4 = 1.",
    },
  ],

  prepa: [
    {
      theme: "Calcul de sommes",
      nom: "le calcul de sommes",
      enonce: "Combien vaut la somme des 2ᵏ, pour k allant de 0 à n ?",
      choix: ["2ⁿ⁺¹ − 1", "2ⁿ − 1", "2ⁿ⁺¹", "n(n + 1)/2"],
      erreurs: [
        "De 0 à n, il y a n + 1 termes, pas n.",
        "Il manque le − 1 : teste avec n = 0, la somme vaut 1.",
        "C'est la somme des k, pas celle des 2ᵏ.",
      ],
      methode: "Somme géométrique de n + 1 termes, de raison 2 : (2ⁿ⁺¹ − 1) / (2 − 1).",
    },
    {
      theme: "Logique et quantificateurs",
      nom: "les quantificateurs",
      enonce: "Quelle est la négation de « pour tout x, il existe y tel que x < y » ?",
      choix: [
        "Il existe x tel que, pour tout y, x ≥ y",
        "Pour tout x, il existe y tel que x ≥ y",
        "Il existe x tel que, pour tout y, x > y",
        "Il existe x et y tels que x ≥ y",
      ],
      erreurs: [
        "Tu changes l'inégalité, mais pas les quantificateurs.",
        "Le contraire de x < y est x ≥ y : l'égalité compte.",
        "« Il existe y » devient « pour tout y ».",
      ],
      methode: "Chaque « pour tout » devient « il existe », et l'inverse. Puis on nie la fin de la phrase.",
    },
    {
      theme: "Développements limités",
      nom: "les développements limités",
      enonce: "Quelle est la limite de (eˣ − 1 − x) / x² en 0 ?",
      choix: ["1/2", "0", "1", "+∞"],
      erreurs: [
        "Tu t'arrêtes à l'ordre 1. Comme on divise par x², il faut l'ordre 2.",
        "Le terme d'ordre 2 est x²/2 : tu oublies de diviser par 2!.",
        "Le dénominateur tend vers 0, mais le numérateur aussi.",
      ],
      methode: "eˣ = 1 + x + x²/2 + o(x²). Le numérateur vaut x²/2 + o(x²), et le quotient tend vers 1/2.",
    },
    {
      theme: "Matrices",
      nom: "les matrices",
      enonce: "A et B sont deux matrices carrées de même taille. À quoi est égal (A + B)² ?",
      choix: ["A² + AB + BA + B²", "A² + 2AB + B²", "A² + B²", "A² + AB + B²"],
      erreurs: [
        "Tu supposes que AB = BA. C'est faux en général.",
        "Tu oublies les produits croisés.",
        "Il manque BA.",
      ],
      methode: "On développe (A + B)(A + B) sans changer l'ordre : A² + AB + BA + B².",
    },
    {
      theme: "Intégration par parties",
      nom: "l'intégration par parties",
      enonce: "Combien vaut l'intégrale de x·eˣ entre 0 et 1 ?",
      choix: ["1", "e", "e − 1", "e/2"],
      erreurs: [
        "Tu évalues x·eˣ aux bornes, sans chercher de primitive.",
        "Tu intègres eˣ tout seul : le x a disparu.",
        "La primitive d'un produit n'est pas le produit des primitives.",
      ],
      methode: "Par parties, une primitive est x·eˣ − eˣ. En 1 elle vaut 0, en 0 elle vaut −1. Le résultat est 1.",
    },
    {
      theme: "Loi géométrique",
      nom: "la loi géométrique",
      enonce: "On lance un dé jusqu'au premier 6. En moyenne, combien de lancers faut-il ?",
      choix: ["6", "3,5", "3", "36"],
      erreurs: [
        "C'est la moyenne des points d'un lancer, pas le nombre de lancers.",
        "Tu prends la moitié de 6. À chaque lancer, on n'a qu'une chance sur 6.",
        "36, c'est l'attente d'un double 6 avec deux dés.",
      ],
      methode: "Premier succès, probabilité 1/6 : l'espérance vaut 1 / (1/6) = 6.",
    },
  ],
};

/** Mélange stable : l'ordre dépend du numéro de la question, pas du hasard. */
export const ordreChoix = (numero: number): number[] => [0, 1, 2, 3].map((i) => (i + numero * 3 + 1) % 4);
