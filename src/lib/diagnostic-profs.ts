// Façon d'expliquer préférée, reliée à un prof dont la bio dit exactement ça.
// N'y mettre que des profs actifs au CRM : au 24/12/2026, trois des profs
// affichés sur le site le sont. Aucun pourcentage de compatibilité : il serait
// inventé. Ajouter un prof = une ligne ici (et `[0-2]` dans lireCopie).

import { profsByName } from "./featured-profs";

const choix = [
  { label: "Avec des mots simples", prof: "Marin Delzoppo" },
  { label: "Étape par étape, avec la démonstration", prof: "Eliott Prat" },
  { label: "En voyant à quoi ça sert", prof: "Raphaël Soeung" },
];

export const styles = choix.map((c) => ({ label: c.label, prof: profsByName(c.prof)[0] }));
