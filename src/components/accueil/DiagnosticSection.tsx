import Entree from "@/components/diagnostic/Entree";
import ExempleCopie from "@/components/diagnostic/ExempleCopie";

export default function DiagnosticSection() {
  return (
    <section id="diagnostic" className="bg-coral-dark py-24 text-white lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">Trouve ce qui te bloque.</h2>
          <p className="mb-10 mt-6 max-w-md text-lg leading-relaxed">
            Six questions, trois minutes, et ta copie corrigée tout de suite. Chaque réponse fausse est expliquée&nbsp;: tu sais exactement quoi reprendre.
          </p>
          <Entree corail />
        </div>
        <ExempleCopie />
      </div>
    </section>
  );
}
