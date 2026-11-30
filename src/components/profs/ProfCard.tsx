import Image from "next/image";
import { schoolLogos, type SchoolKey } from "@/lib/profs";

interface ProfCardProps {
  name: string;
  school: string;
  logos?: SchoolKey[];
  role: string;
  coursesCount: number;
  rating?: number;
  satisfaction?: string;
  highlights?: { value: string; label: string }[];
  badge?: string;
  bio: string;
  avatar: string;
  photo?: string;
  color?: string;
  /** Accepté pour compatibilité avec les anciens appels, plus utilisé. */
  delay?: number;
  city: string;
}

// Fiche prof : grand portrait, puis ce qu'un parent veut savoir (école,
// expérience, façon d'enseigner). Seuls les chiffres réels sont affichés.
export default function ProfCard({
  name,
  school,
  logos = [],
  role,
  coursesCount,
  satisfaction,
  highlights,
  badge,
  bio,
  avatar,
  photo,
  color = "#E1613E",
  city,
}: ProfCardProps) {
  const facts: string[] = [];
  if (coursesCount > 0) facts.push(`${coursesCount} cours donnés`);
  else facts.push("Nouveau prof");
  if (satisfaction) facts.push(`${satisfaction.replace("%", " %")} de satisfaction`);
  (highlights ?? []).forEach((h) => facts.push(`${h.value}, ${h.label}`));

  const isFounder = /fondat/i.test(role);

  return (
    <article className="card p-4 sm:p-5 flex flex-col sm:flex-row gap-5 h-full">
      <div className="relative w-full sm:w-40 aspect-[4/3] sm:aspect-[4/5] flex-shrink-0 overflow-hidden rounded-2xl bg-cream-soft">
        {photo ? (
          <Image
            src={photo}
            alt={`${name}, prof de maths MathSquads à ${city}, ${school}`}
            fill
            sizes="(min-width:640px) 180px, 90vw"
            className="object-cover object-[center_25%]"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center font-display font-bold text-4xl text-white"
            style={{ background: color }}
          >
            {avatar}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="font-display font-bold text-xl text-ink">{name}</h3>
          {isFounder && (
            <span className="px-2 py-0.5 rounded-full bg-coral-50 text-coral-deep text-xs font-semibold">
              Cofondateur
            </span>
          )}
          {badge && (
            <span className="px-2 py-0.5 rounded-full bg-ink text-cream text-xs font-semibold">{badge}</span>
          )}
        </div>
        <p className="text-sm text-ink/70 mb-3">
          {school} · {city}
        </p>

        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-coral-deep mb-4">
          {facts.slice(0, 3).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <p className="text-[0.95rem] text-ink/75 leading-relaxed flex-1">{bio}</p>

        {logos.length > 0 && (
          <div className="mt-4 pt-4 border-t border-ink/10 flex items-center gap-5">
            {logos.map((key) => {
              const logo = schoolLogos[key];
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={key}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-8 w-auto max-w-[130px] object-contain"
                  loading="lazy"
                />
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
