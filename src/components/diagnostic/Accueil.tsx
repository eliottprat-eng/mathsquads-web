import HandUnderline from "@/components/ui/HandUnderline";
import Entree from "./Entree";
import ExempleCopie from "./ExempleCopie";

/** Premier écran de /diagnostic, aussi rendu côté serveur pour les moteurs. */
export default function Accueil({ lienAbime = false }: { lienAbime?: boolean }) {
  return (
    <section className="quadrillage overflow-hidden bg-cream pb-24 pt-24 text-ink lg:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          {lienAbime && (
            <p role="status" className="mb-6 rounded-xl bg-coral-50 p-4 text-ink">Ce lien de copie est incomplet. Refais le diagnostic, il prend 3 minutes.</p>
          )}
          <h1 className="mb-6 font-display text-[2.6rem] font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            Qu&apos;est-ce qui te <HandUnderline>bloque</HandUnderline> en maths&nbsp;?
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
            Six questions de ton niveau, trois minutes. Tu reçois ta copie corrigée tout de suite, avec l&apos;erreur exacte derrière chaque réponse fausse.
          </p>
          <Entree />
        </div>
        <ExempleCopie />
      </div>
    </section>
  );
}
