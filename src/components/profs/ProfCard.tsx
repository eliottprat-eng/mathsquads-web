"use client";

import { motion } from "framer-motion";
import { Star, BookOpen, GraduationCap, Quote, MapPin, Languages } from "lucide-react";
import Image from "next/image";
import { readableAccent } from "@/lib/palette";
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
  delay?: number;
  city: string;
}

export default function ProfCard({
  name,
  school,
  logos = [],
  role,
  coursesCount,
  rating,
  satisfaction,
  highlights,
  badge,
  bio,
  avatar,
  photo,
  color = "#E1613E",
  delay = 0,
  city,
}: ProfCardProps) {
  // Couleur d'origine pour les aplats et les icônes, variante lisible pour le texte.
  const textColor = readableAccent(color);

  // Tuiles de stats : on n'affiche que des chiffres réels, puis les points forts.
  const tiles: { icon: React.ReactNode; value: string | number; label: string }[] = [];
  if (coursesCount > 0)
    tiles.push({ icon: <BookOpen size={14} style={{ color }} className="flex-shrink-0" />, value: coursesCount, label: "cours donnés" });
  if (satisfaction)
    tiles.push({ icon: <Star size={14} className="text-gold flex-shrink-0" />, value: satisfaction, label: "satisfaction" });
  (highlights ?? []).forEach((h, i) =>
    tiles.push({
      icon:
        i === 0 ? (
          <GraduationCap size={14} style={{ color }} className="flex-shrink-0" />
        ) : (
          <Languages size={14} className="text-gold flex-shrink-0" />
        ),
      value: h.value,
      label: h.label,
    })
  );

  return (
    <motion.div
      className="relative card overflow-hidden cursor-default"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: color }} />

      <div className="relative z-10 p-5 sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl relative overflow-hidden flex-shrink-0 shadow-soft">
              {photo ? (
                <Image
                  src={photo}
                  alt={`${name}, prof de maths MathSquads, ${school}`}
                  fill
                  className="object-cover object-top"
                  // La vignette fait ~103px (w-24 avec html à 107 %). On demande plus large
                  // pour rester net sur écrans Retina, et une qualité plus haute que 75.
                  sizes="160px"
                  quality={90}
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center font-display font-bold text-3xl text-white"
                  style={{ background: color }}
                >
                  {avatar}
                </div>
              )}
            </div>

            <div>
              <h3 className="font-display font-bold text-xl text-ink">{name}</h3>
              <div className="flex items-center gap-1.5 mt-1">
                <GraduationCap size={13} className="text-ink/70" />
                <span className="text-sm text-ink/70">{school}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <div
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                  style={{ background: `${color}14`, color: textColor }}
                >
                  {role}
                </div>
                {badge && (
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-ink text-cream">
                    {badge}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* City badge (masqué sur mobile : les fiches sont déjà groupées par ville) */}
          <div className="hidden sm:flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-ink/5 text-xs text-ink/70">
              <MapPin size={11} />
              {city}
            </div>
            {rating !== undefined ? (
              <div className="flex items-center gap-1">
                <Star size={12} className="text-gold fill-gold" />
                <span className="text-sm font-bold text-ink/70">{rating}.0</span>
              </div>
            ) : coursesCount === 0 ? (
              <div className="text-xs font-semibold text-coral-dark">Nouveau</div>
            ) : null}
          </div>
        </div>

        {/* Stats row : vrais compteurs d'abord, complétés par les points forts du prof */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {tiles.slice(0, 2).map((t, i) => (
            <div key={i} className="flex items-center gap-2 rounded-xl p-3 bg-ink/[0.03]">
              {t.icon}
              <div>
                <div className="font-bold text-ink text-sm">{t.value}</div>
                <div className="text-xs text-ink/70">{t.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bio */}
        <div className="relative">
          <Quote size={16} className="text-ink/20 mb-2" />
          <p className="text-sm text-ink/70 leading-relaxed">{bio}</p>
        </div>

        {/* Logos des écoles */}
        {logos.length > 0 && (
          <div className="mt-5 pt-4 border-t border-ink/10 flex items-center gap-5">
            {logos.map((key) => {
              const logo = schoolLogos[key];
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={key}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-10 w-auto max-w-[150px] object-contain"
                  loading="lazy"
                />
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
