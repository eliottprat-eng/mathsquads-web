import type { ReactNode } from "react";

// En-tête commun des pages intérieures, aligné sur le hero de l'accueil :
// sur-titre, grand titre aligné à gauche, chapeau, actions, et un visuel
// optionnel à droite.
export default function PageHero({
  eyebrow,
  title,
  lead,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative bg-cream quadrillage overflow-hidden">
      <div
        className={`max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-14 lg:pt-36 lg:pb-20 ${
          aside ? "grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center" : ""
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-coral-deep mb-5">{eyebrow}</p>
          <h1
            className="font-display font-bold text-ink leading-[1.02] tracking-[-0.04em] mb-6"
            style={{ fontSize: "clamp(2.6rem, 5.4vw, 5rem)" }}
          >
            {title}
          </h1>
          {lead && <div className="text-lg sm:text-xl text-ink/75 leading-relaxed mb-8">{lead}</div>}
          {children}
        </div>
        {aside && <div>{aside}</div>}
      </div>
    </section>
  );
}
