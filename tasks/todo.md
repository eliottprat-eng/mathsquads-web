# Diagnostic (branche parcours-reservation, 2026-12-24)

Spec validée par Marin le 2026-12-24. Remplace le défi du jour. Rien en ligne sans son ok.

Critères communs : aucun chiffre inventé (ni compatibilité, ni note promise) ; résultat sans donner son mail ;
seuls les profs actifs au CRM sont proposés ; clavier, 375 px et mouvement réduit ; envoi du formulaire inchangé.

- [x] 1. Questions : 5 classes x 6 notions, chaque mauvaise réponse nomme une erreur précise
- [x] 1-vérif. node scripts/check-diagnostic.mts : résultats recalculés, erreurs types recalculées
- [x] 2. Parcours élève : 6 questions, copie corrigée, plan de la 1ère heure, prof, lien pour les parents
- [x] 2-vérif. parcours joué, lien rouvert, lien abîmé
- [x] 3. Parcours parent : notes, échéance, rythme, budget sur lib/pricing.ts
- [x] 3-vérif. budget recalculé à la main, objectif irréaliste
- [x] 4. Parcours urgence : temps restant, plan de révision, appel ou SMS
- [x] 4-vérif. ce soir, 23 h, après-demain
- [x] 5. Accueil, menu, pied de page, sitemap, llms.txt, confidentialité
- [x] 6. Réservation : diagnostic joint à la demande
- [x] 6-vérif. contenu envoyé intercepté, aucun vrai mail
- [x] 7. Check final : build, lint, 1440 et 375, clavier
- [x] 8. Mise en ligne : ok de Marin le 2026-12-24

---

# Refonte 2027 : « le site est un cours » (branche refonte-2027, 2026-12-22)

Idée : le visiteur comprend une vraie notion en quelques secondes, puis réserve. Identité inchangée
(crème, encre, corail, or, sauge, Poppins / Inter / Caveat, logo M²). Rien en prod sans l'ok de Marin.

Critères : promesse, prix et 1ère heure offerte lisibles sans scroller ; chaque interaction marche au doigt,
à la souris et au clavier ; aucun chiffre ni avis inventé ; formulaire prérempli et envoi inchangé ; SEO gardé
(title, FAQ, bloc définition, liens villes) ; 375 px sans débordement.

- [x] 1. Hero : courbe à manipuler, fondateurs détourés sous la courbe
- [x] 1-vérif. sommet atteint à la souris, au doigt, au clavier
- [x] 2. Déclic : le carré (a+b)² au scroll, tableau bleu nuit
- [x] 3. Profs : leur façon d'expliquer, un par un
- [x] 4. Résultats : 8 à 16
- [x] 5. Défi du jour : 21 questions, collège / lycée / prépa
- [x] 5-vérif. script scripts/check-defis.mts
- [x] 6. Réservation : niveau + lieu = prix, profs, formulaire prérempli
- [x] 6-vérif. contenu envoyé intercepté, aucun vrai mail
- [x] 7. Copie du visiteur : la note passe de 8 à 20
- [x] 8. Check final : build, lint, parcours complet 1440 et 375

- [ ] 9. Mise en ligne : attend l'ok de Marin

---

# Refonte design MathSquads — clair, chaleureux, rassurant

Direction validée par Marin : fond clair, palette chaleureuse (corail + navy encre + or
mat + sauge), typo éditoriale (Fraunces + Inter), zéro gradient (règle ui-ux.md), zéro
glow/glass, zéro tic IA (mono uppercase letterspacé, emojis, dégradés).

## 1. Design tokens
Critères : (1) tailwind.config.ts + globals.css portent la nouvelle palette/typo,
(2) plus aucune classe glow/glass/gradient/shimmer dans le CSS, (3) build compile.
- [x] tailwind.config.ts — nouvelle palette (ink, coral, gold, sage, cream), fonts
- [x] globals.css — reset des utilitaires (.card, .btn-primary, .btn-secondary, .section-tag)

## 2. Composants partagés
Critères : Navbar/Footer lisibles sur fond clair, sticky nav propre, plus de mono uppercase.
- [x] Navbar.tsx
- [x] Footer.tsx
- [x] MathParticles.tsx + FloatingMathSymbols.tsx (recolorées pour fond clair)
- [x] SectionLabel.tsx (supprimé, remplacé par .section-tag partout)

## 3. Page d'accueil
Critères : hero éditorial clair, sections alternent fond cream/blanc/ink pour casser le
rythme, plus aucune carte "glass", stats en compteurs conservés.
- [x] Hero.tsx
- [x] ConstatSection, BeforeAfterSection, WhySection, ForWhoSection
- [x] SchoolLogosSection, TestimonialsSection, PricingHomepageSection
- [x] FAQSection, PresenceSection, CTASection
- [x] StatsSection.tsx — supprimé (mort, non importé)

## 4. Composants profs / pricing / formulaire
- [x] ProfCard.tsx, PricingCard.tsx, BookingForm.tsx

## 5. Sous-pages
- [x] profs, tarifs, college-lycee, cpge-postbac, devenir-prof
- [x] cours-maths-en-ligne-lyon (article SEO + FAQ locale)
- [x] not-found.tsx, opengraph-image.tsx
- [x] cgu, confidentialite, mentions-legales (restyle léger, contenu inchangé)

## 6-vérif. Vérification
Preuve requise avant de livrer :
- [x] npm run build sans erreur
- [x] Capture d'écran desktop + mobile 375px (page d'accueil + 1 sous-page)
- [x] Console DevTools sans erreur
- [x] Grep : zéro résidu `glass-card|text-gradient|gradient-border|shimmer|font-mono.*uppercase`
- [x] Contraste AA vérifié sur les couleurs clés (coral/ink sur cream)

## 7. SEO — état des lieux
Déjà en place (bon niveau) : sitemap.ts, robots.ts, JSON-LD (Organization/Website/FAQ/
Course/Breadcrumb), metadata + canonical par page, OG/Twitter cards.
Ajustements prévus : régénérer opengraph-image.tsx avec la nouvelle palette (cohérence
visuelle réseaux sociaux), vérifier que les alt d'images survivent à la refonte.

---

## Objectif : Exécution playbook GEO — mentions de marque (solo, 06/08)

Base : `tasks/geo-mentions-playbook.md` (déjà écrit le 30/07, pas encore exécuté —
vérifié le 06/08 : pas de page LinkedIn société trouvée, pas de GBP, pas de YouTube).
Delta par rapport au playbook d'origine : Eliott non impliqué pour l'instant (Marin
gère seul), et objectif double — GEO (citations IA long terme) **+** leads directs
(threads à intention d'achat immédiate), pas juste GEO.

Contrainte outillage : reddit.com est bloqué par la politique de mon navigateur —
je ne peux pas chercher les threads live ni poster à ta place. Cette partie reste
manuelle ; je fournis les requêtes de recherche et les brouillons prêts à adapter.

- [ ] 1. Google Business Profile "MathSquads"
      Critères : (1) fiche créée, catégorie "Service de soutien scolaire", zone Lyon
      métropole, (2) lien mathsquads.com + tél renseignés, (3) 3 avis élèves obtenus
      dans la semaine.
      Pourquoi en premier : 20 min, impact direct sur "cours de maths Lyon" en
      recherche locale ET en Google AI Overviews — le plus fort ratio effort/résultat.
- [ ] 1-vérif. Rechercher "MathSquads" sur Google Maps → fiche visible + capture d'écran
- [ ] 2. Page LinkedIn société MathSquads
      Critères : (1) page créée avec tagline + description du playbook (section 1),
      (2) Marin ajoute "Cofondateur, MathSquads" à son profil, (3) 1 post d'annonce publié.
      Note : le post fondateur croisé (Eliott + Marin) attend qu'il soit dispo — ne pas
      bloquer la page pour ça, la créer maintenant.
- [ ] 2-vérif. URL de la page LinkedIn accessible publiquement + capture d'écran
- [ ] 3. Reddit — cadence GEO (mentions différées, autorité)
      Critères : (1) 3 réponses utiles postées sur r/prepas/r/etudiants/r/Lyon sans
      mention MathSquads sur 2 semaines, (2) ton no mode entier de leçon de "je suis
      concerné" respecté, (3) ratio 9 utile / 1 mention tenu.
      Recherches à lancer manuellement chaque semaine (reddit.com bloqué côté outil) :
      "prépa ECG méthode maths", "terminale spé maths méthode", "rattraper retard maths".
- [ ] 3-vérif. Capture des réponses postées (ou lien) + relecture ton/ratio par Marin
- [ ] 4. Reddit — cadence leads directs (intention d'achat immédiate)
      Critères : (1) recherche hebdo sur les 3 requêtes ci-dessous, (2) réponse avec
      mention transparente ("je suis concerné") postée sous 24-48h sur les threads
      pertinents trouvés, (3) lien de suivi (1ère heure gratuite) uniquement si demandé
      explicitement dans le fil, jamais en push.
      Requêtes de recherche Reddit à lancer par Marin : "recommandation prof de maths"
      Lyon/Paris, "cours particuliers avis" Lyon/Paris, "soutien scolaire terminale
      conseil". Brouillon de réponse : reprendre le template section 3 du playbook
      ("Sur cours particuliers Lyon, vous recommandez quoi ?").
- [ ] 4-vérif. Tableau simple (date, sub, lien thread, mention ou pas, résultat) tenu
      à jour par Marin — même sommaire, sert de preuve et évite le spam répété au même sub
- [ ] FINAL. Check d'intégration : GBP + LinkedIn + 1er cycle Reddit (GEO et lead)
      vécus une fois de bout en bout, calendrier hebdo tenable posé pour la suite.

---

# Pages villes Paris + Lille (SEO local, issu de Search Console du 2026-10-02)

Constat GSC : 36 clics / 457 impressions sur 3 mois, "prix/tarif cours de maths" à la
position 75-80 (requête nationale), aucune page pour Paris et Lille alors que les profs et
les prix existent. Livraison directe sur main (choix Marin). Prix = grille actuelle, rien d'inventé.

## 1. Données + composant
Critères : (1) `src/lib/city-pages.ts` porte contenu, FAQ et prix de chaque ville, (2) un seul
composant `CityPage` rend les deux pages, (3) profs affichés = ceux de `profs.ts`, (4) aucun tiret long ni emoji.
- [x] 1. Créer lib/city-pages.ts + components/city/CityPage.tsx
- [x] 1-vérif. Typecheck + lint passent

## 2. Routes + maillage
Critères : (1) /cours-maths-paris et /cours-maths-lille avec metadata + JSON-LD (Course, WebPage, FAQ, Breadcrumb),
(2) ajoutées au sitemap, (3) liens depuis Footer, /tarifs et la page Lyon.
- [x] 2. Pages, sitemap, liens internes
- [x] 2-vérif. `npm run build` sans erreur, les 2 routes présentes, HTML contient title/h1/JSON-LD

## 3. Rendu
- [x] 3-vérif. Captures 375px + desktop, console vide, liens OK, prix identiques à /tarifs

- [ ] FINAL. Push main (fetch + rebase), URL live en 200, demander l'indexation dans Search Console
- [ ] REQS. Relire la demande d'origine : pages villes + niveau + page tarifs claire. Signaler ce qui n'est pas couvert

# SEO : Paris seconde/terminale, liens du robot, relevé du lundi (2026-12-26)
- [x] 1. Étoffer Seconde et Terminale sur /cours-maths-paris (pas de nouvelle page)
- [ ] 1-vérif. Build, rendu mobile, texte présent en production
- [ ] 2. Robot d'articles : liens vers les pages par niveau et /cours-maths-lyon
- [ ] 2-vérif. Relire la consigne enregistrée
- [ ] 3. Relevé Search Console chaque lundi, Mac éteint, lu par le robot d'articles
- [ ] 3-vérif. Un vrai passage, chiffres comparés à la Search Console
