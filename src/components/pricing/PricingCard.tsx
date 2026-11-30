import Link from "next/link";
import { ArrowRight, MapPin, Video } from "lucide-react";
import { levelDetails, type PricingFormula } from "@/lib/pricing";

// Carte tarif partagée par l'accueil et la page /tarifs (données : lib/pricing).
export default function PricingCard({
  formula,
  showDetails = true,
  showCta = true,
}: {
  formula: PricingFormula;
  showDetails?: boolean;
  showCta?: boolean;
}) {
  const online = formula.courseMode === "online";
  return (
    <div
      className={`relative card p-7 flex flex-col gap-5 h-full ${
        formula.featured ? "ring-2 ring-coral/30" : ""
      }`}
    >
      {formula.featured && (
        <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-coral-dark text-white text-xs font-semibold">
          Le plus choisi
        </span>
      )}

      <div>
        <p className="inline-flex items-center gap-1.5 text-sm text-ink/70 mb-1">
          {online ? (
            <Video size={14} className="text-coral" aria-hidden="true" />
          ) : (
            <MapPin size={14} className="text-coral" aria-hidden="true" />
          )}
          {formula.place}
        </p>
        <h3 className="font-display font-bold text-2xl text-ink">{formula.title}</h3>
        {showDetails && <p className="text-sm text-ink/70 mt-2">{formula.description}</p>}
      </div>

      <dl className="flex flex-col flex-1">
        {formula.tiers.map((t) => (
          <div
            key={t.level}
            className="flex items-center justify-between gap-4 py-3 border-b border-ink/10 last:border-0"
          >
            <dt>
              <span className="block text-ink/80 text-sm font-semibold">{t.level}</span>
              {showDetails && (
                <span className="block text-xs text-ink/55 mt-0.5">{levelDetails[t.level]}</span>
              )}
            </dt>
            <dd className="font-display font-bold text-xl text-ink whitespace-nowrap">
              {t.price}&nbsp;€<span className="text-sm font-semibold text-ink/60">/h</span>
            </dd>
          </div>
        ))}
      </dl>

      {showCta && (
        <Link
          href="/tarifs#booking"
          className={`w-full text-sm group ${formula.featured ? "btn-primary" : "btn-secondary"}`}
        >
          Réserver un cours
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
