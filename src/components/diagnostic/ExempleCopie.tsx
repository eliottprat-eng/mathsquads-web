import { questions } from "@/lib/diagnostic-questions";
import LigneCorrigee from "./LigneCorrigee";

/** Aperçu d'une copie corrigée : la vraie correction, sur trois questions de collège. */
export default function ExempleCopie() {
  const [fractions, , , , pythagore, pourcentages] = questions.college;
  return (
    <figure>
      <ol className="overflow-hidden rounded-2xl bg-white text-ink shadow-card">
        <LigneCorrigee question={pythagore} reponse="0" delai={0.5} />
        <LigneCorrigee question={fractions} reponse="1" delai={1} />
        <LigneCorrigee question={pourcentages} reponse="v" delai={1.5} />
      </ol>
      <figcaption className="mt-4 text-right font-hand text-2xl font-bold">un exemple de copie, au collège</figcaption>
    </figure>
  );
}
