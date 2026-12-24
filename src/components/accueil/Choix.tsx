/** Groupe de boutons à choix unique (niveau, lieu). */
export default function Choix({
  titre,
  options,
  actif,
  choisir,
  sombre = false,
}: {
  titre: string;
  options: readonly string[];
  actif: number;
  choisir: (i: number) => void;
  /** Sur fond bleu nuit. */
  sombre?: boolean;
}) {
  const plein = sombre ? "border-white bg-white text-ink" : "border-ink bg-ink text-white";
  const vide = sombre ? "border-white/40 text-white hover:border-white" : "border-ink/20 bg-white text-ink hover:border-ink/60";
  return (
    <div role="group" aria-label={titre} className="mb-7">
      <p className="mb-3 font-display text-xl font-semibold">{titre}</p>
      <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
        {options.map((o, i) => (
          <button
            key={o}
            type="button"
            aria-pressed={i === actif}
            onClick={() => choisir(i)}
            className={`rounded-xl border-2 px-5 py-3 font-semibold transition-colors odd:last:col-span-2 ${
              i === actif ? plein : vide
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
