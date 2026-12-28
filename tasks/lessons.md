# Lessons — MathSquads

[2026-07-13] | `@apply border border-ink/8` et `@apply ... shadow-soft` plantaient le build (Tailwind ne résolvait pas le modificateur d'opacité ni le nom d'ombre custom dans `@apply`) | Dans `globals.css` de ce projet, éviter les modificateurs d'opacité (`/8`) et les noms d'ombre custom à l'intérieur d'un `@apply` — écrire la couleur en `rgba()` brut à côté de l'`@apply`, ou utiliser la classe Tailwind directement en JSX plutôt que via un composant CSS.

[2026-07-13] | Un fade en `bg-gradient-to-r from-cream via-cream/40 to-transparent` avait été utilisé pour estomper le bord d'une photo hero | La règle "zéro gradient" (ui-ux.md) s'applique aussi aux fondus monochromes, pas seulement aux dégradés colorés visibles. Préférer une image encadrée (rounded-3xl, bords nets) plutôt qu'un fade en bord de section.

[2026-07-30] | FormSubmit répond HTTP 200 même quand l'envoi échoue : le code ne testait que `res.ok`, donc l'écran « Demande envoyée ! » s'affichait alors que rien n'était transmis. Perte silencieuse de demandes pendant des jours | Toujours valider le champ métier de la réponse (`success === "true"`), jamais le seul statut HTTP. Pour un service tiers sans SDK, sonder l'API en échec réel avant de coder la détection de succès.

[2026-07-30] | Relayer FormSubmit par une route serveur Next.js semblait plus robuste (anti-bloqueurs de pub), mais FormSubmit renvoie 403 aux IP de datacenter Vercel | Ces services de formulaires gratuits attendent un appel depuis le navigateur du visiteur. Avant de déplacer un appel tiers côté serveur, comparer la même requête depuis une IP résidentielle et depuis la prod.

[2026-07-30] | Deux formulaires (réservation élève, candidature prof) ont été livrés avec `await new Promise(r => setTimeout(r, 1500))` puis écran de succès : faux envoi, candidatures perdues | Aucun formulaire n'est « terminé » tant qu'une requête réelle n'a pas été observée. Vérif obligatoire : intercepter `window.fetch` dans le navigateur, soumettre, lire l'URL et le payload réellement envoyés.

[2026-07-30] | Un `npm run build` lancé pendant que `next dev` tournait a cassé le cache `.next` : pages non hydratées (0 élément React), ce qui ressemblait à un vrai bug de prod et m'a fait partir sur une fausse piste | Ne pas builder sur le même dossier qu'un dev server actif. Devant une page non hydratée en local, confirmer sur la prod avant de diagnostiquer.

[2026-07-30] | Un `route.ts` exportant une constante partagée (`CONTACT_EMAIL`) a cassé le build avec une erreur de typage obscure sur `OmitWithTag` | Dans un `route.ts`, n'exporter que les handlers HTTP. Les constantes partagées vont dans `/lib` ou `/services`.

[2026-07-30] | Des commits d'Eliott poussés entre deux sessions ont réintroduit un numéro déjà retiré, et un `git push` a été rejeté | Toujours `git fetch` + rebase avant de pousser sur ce repo, et lire ce que ses commits ont changé : un « reste » apparent peut être un ajout délibéré de sa part, à signaler plutôt qu'à écraser en silence.

[2026-09-07] | Tests de formulaire faussés deux fois par l'outil : (a) mocker `window.fetch` depuis la console d'automatisation crée une `Response` cross-realm que le `await res.json()` de la page ne résout jamais (bouton bloqué en chargement, ni succès ni erreur) ; (b) un onglet en arrière-plan (`document.visibilityState === "hidden"`) throttle timers et requêtes, donc l'`AbortController` ne se déclenche pas | Pour prouver qu'un formulaire envoie vraiment : intercepter le fetch UNIQUEMENT pour lire le payload, puis valider le dernier maillon en rejouant ce payload exact vers l'API depuis node. Ne pas conclure « le site est cassé » depuis un onglet masqué.

[2026-09-07] | FormSubmit refuse les soumissions dont l'origine est `localhost` : en dev le formulaire affiche toujours l'état d'erreur | Normal, pas un bug. Tester le vrai envoi depuis la prod ou en rejouant le payload avec l'en-tête `Referer: https://www.mathsquads.com/`.

[2026-09-07] | Resend refuse d'écrire à une autre adresse que celle du compte tant qu'aucun domaine n'est vérifié (`You can only send testing emails to your own email address`) | Avec l'expéditeur de test `onboarding@resend.dev`, seul le mail du compte Resend est joignable. Pour livrer sur une autre boîte : vérifier le domaine sur resend.com/domains (DNS), puis passer `RESEND_FROM` sur une adresse de ce domaine.

[2026-09-07] | Clé API collée en clair dans la conversation | Une clé passée en chat est compromise : la révoquer et en régénérer une après usage. Ne jamais l'écrire dans un fichier versionné — vérifier `git check-ignore .env.local` AVANT d'écrire, et relire `git diff --cached` avant de commiter.

[2026-09-08] | Resend choisi puis abandonné : il exige un MX sur `send.<domaine>`, or le DNS de mathsquads.com est chez Wix qui ne gère les MX que sur le domaine racine | Vérifier les contraintes DNS du domaine (`dig NS`) AVANT de proposer un fournisseur d'emails. Alternatives sans MX si besoin un jour : Brevo, Postmark, SendGrid (TXT/CNAME seulement). Sinon migrer le DNS vers Cloudflare ou Vercel.

[2026-11-25] | Captures d'écran prises dans un bac à sable sans accès à Google Fonts : le texte s'affichait en Times (police de secours), et on a cru que la police du site avait changé | Pour un rendu fidèle hors ligne : builder avec `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` pointant vers un mock qui sert les woff2 de `@fontsource/inter` et `@fontsource/poppins` (installés via npm), et supprimer `.next` avant (le cache garde les anciennes polices). Les piles `font-family` du site ont maintenant un `sans-serif` générique en secours.

[2026-11-30] | Avec Next 16 (Turbopack par défaut), le mock `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` sous forme de Proxy JS ne marche plus (Turbopack sérialise le module : « url not found »), et un `npm i` normal supprime les paquets installés en `--no-save` (@fontsource/*) | Le mock doit être un objet littéral avec les URL exactes (Inter, Poppins, Caveat), à générer une fois via `next build --webpack`. Réinstaller `@fontsource/{inter,poppins,caveat}` en `--no-save` après chaque `npm i`. Pour les captures, servir les woff2 en interceptant les requêtes `/home/.../node_modules/@fontsource/**` dans Playwright.

[2026-11-30] | Le favicon en ligne était encore celui de Vercel (triangle) et le schema Organization déclarait le logo d'emlyon | `src/app/favicon.ico`, `icon.png`, `apple-icon.png` et `site.logo` pointent maintenant vers le logo MathSquads (`public/images/logo-mathsquads.png`). À vérifier après tout changement d'identité visuelle.

[2026-12-22] | Le bouton d'appel de la barre mobile était recouvert par la bulle de chat Causerie, sur le site en ligne aussi | La bulle occupe le coin bas droit : ne rien placer de cliquable dessous, et faire les captures mobiles avec le chat chargé.

[2026-12-22] | Le programme de maths de Seconde et de Première a changé à la rentrée 2026 (BO n° 14 du 2 avril 2026), celui de Terminale change à la rentrée 2027 | Avant d'écrire sur un programme, une date ou un coefficient, vérifier education.gouv.fr ou Onisep. À la rentrée 2027, réviser /cours-maths-terminale (src/lib/level-pages.ts).

[2026-12-24] | Sur mobile, la copie du diagnostic s'ouvrait 400 px trop bas : Next 16 ne remonte pas en haut quand seuls les paramètres d'adresse changent, et ne coupe plus le défilement doux du site entre deux pages | `data-scroll-behavior="smooth"` sur `<html>`, et remonter soi-même en haut quand l'écran change par paramètre (`Diagnostic.tsx`). Tester chaque passage d'écran en partant du milieu de la page, en 375 px.

[2026-12-24] | Un trait SVG animé avec `pathLength` et `vector-effect: non-scaling-stroke` s'arrête à mi-chemin dès qu'il est étiré ; et un élément entièrement masqué par `clip-path` n'est pas toujours vu par `whileInView` | Dévoiler avec `clip-path`, et poser `whileInView` sur un parent non masqué (`Stylo.tsx`).

[2026-12-24] | Les réponses du diagnostic sont dans l'adresse, que Vercel Analytics lit | Toute donnée mise dans une adresse doit être retirée de la mesure d'audience (`Audience.tsx`).
[2026-12-28] | Demande de Carole perdue : FormSubmit se fige par vagues de 30 s environ et le site abandonnait au bout de 15 s, sans nouvel essai. En plus, le champ piège à robots bloquait un humain à chaque clic si son navigateur le remplissait | Un formulaire qui dépend d'un service tiers a toujours une attente longue, des essais automatiques et si possible un 2e canal. Test des pannes : `node ~/.claude/skills/playwright/scripts/mathsquads-formulaire.mjs <base>` (7 cas, aucun envoi réel). Les essais seuls n'ont pas suffi (vrai envoi encore en échec après 90 s) : il a fallu le 2e canal, script Google `doPost`
