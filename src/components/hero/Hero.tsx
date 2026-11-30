"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Video } from "lucide-react";
import AvatarStack from "@/components/ui/AvatarStack";
import { stats } from "@/lib/stats";
import { heroProfs, shortSchool } from "@/lib/featured-profs";
import type { Prof } from "@/lib/profs";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: "easeOut" as const },
});

const proof = [
  `${stats.coursDonnesTexte}+ cours donnés`,
  `${stats.satisfactionMoyenne} % d'élèves satisfaits`,
  `dès ${stats.prixDepart}\u00a0€/h`,
];

/** Trait manuscrit sous un mot, dessiné à la main plutôt qu'un soulignement CSS. */
function HandUnderline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 20"
      preserveAspectRatio="none"
      className="absolute left-0 -bottom-2 w-full h-[0.32em] text-coral"
    >
      <motion.path
        d="M4 14 C 60 6, 120 4, 180 8 S 270 14, 296 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.7, ease: "easeInOut" }}
      />
    </svg>
  );
}

function Portrait({
  prof,
  className,
  sizes,
  subtitle,
  priority = false,
}: {
  prof: Prof;
  className: string;
  sizes: string;
  subtitle?: string;
  priority?: boolean;
}) {
  return (
    <figure className="flex flex-col gap-2.5">
      <div className={`relative overflow-hidden rounded-3xl bg-cream-soft shadow-card ${className}`}>
        <Image
          src={prof.photo}
          alt={`${prof.name}, prof de maths MathSquads à ${prof.city}`}
          fill
          sizes={sizes}
          className="object-cover"
          priority={priority}
        />
      </div>
      <figcaption className="px-1 leading-tight">
        <span className="block font-display font-semibold text-ink text-[0.95rem]">{prof.name}</span>
        <span className="block text-xs text-ink/60 mt-0.5">
          {subtitle ?? `${shortSchool(prof)} · ${prof.city}`}
        </span>
      </figcaption>
    </figure>
  );
}

/** Prof mis en avant à côté des fondateurs : même format, un cran plus petit. */
function FeaturedProf({ prof, note }: { prof: Prof; note: string }) {
  return (
    <figure className="relative w-[80%] flex flex-col gap-2.5">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-cream-soft shadow-card">
        <Image
          src={prof.photo}
          alt={`${prof.name}, prof de maths MathSquads à ${prof.city}`}
          fill
          sizes="(min-width:1024px) 220px, 35vw"
          className="object-cover object-top"
        />
      </div>
      <figcaption className="px-1 leading-tight">
        <span className="block font-display font-semibold text-ink text-[0.95rem]">{prof.name}</span>
        <span className="block text-xs text-ink/60 mt-0.5">
          Ingénieur Mines × emlyon
        </span>
        <span className="block text-xs font-semibold text-coral-deep mt-0.5">
          {prof.coursesCount} cours donnés
        </span>
      </figcaption>
      <span className="absolute -top-7 -right-10 font-hand text-2xl text-coral-dark rotate-[-6deg] pointer-events-none">
        {note}
      </span>
    </figure>
  );
}

/** Petite copie corrigée : rappelle qu'on parle de vrais exercices, pas d'une appli. */
function CorrectedSheet() {
  return (
    <div className="relative w-56 rounded-2xl bg-white shadow-card border border-ink/10 px-5 py-4 rotate-[-3deg]">
      <svg aria-hidden="true" className="absolute inset-0 w-full h-full rounded-2xl text-ink/[0.06]">
        <defs>
          <pattern id="carreaux" width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M14 0H0V14" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#carreaux)" />
      </svg>
      <p className="relative font-hand text-[1.45rem] leading-snug text-ink">
        f(x) = x² - 4x + 3
        <br />
        f&apos;(x) = 2x - 4
      </p>
      <p className="relative font-hand text-[1.45rem] leading-snug text-ink">
        f&apos;(x) = 0 pour x = 2{" "}
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" className="inline-block text-sage -mt-1">
          <path d="M2 10 L 7 15 L 16 3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </p>
      <p className="relative font-hand text-xl text-coral-dark mt-1 rotate-[-2deg]">Bien vu, c&apos;est ça !</p>
    </div>
  );
}

export default function Hero() {
  const [eliott, marin, raphael] = heroProfs;

  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-12 items-center">
          {/* ── TEXTE ── */}
          <div className="max-w-xl">
            <motion.p {...fadeUp(0.05)} className="text-sm font-semibold text-coral-deep mb-5">
              Cours particuliers de maths · Lyon, Lille, Paris et en visio
            </motion.p>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display font-bold text-ink leading-[1.04] mb-6"
              style={{ fontSize: "clamp(2.6rem, 5.2vw, 4.6rem)" }}
            >
              Des profs de maths qui sont{" "}
              <span className="relative inline-block whitespace-nowrap">
                passés par là
                <HandUnderline />
              </span>
              .
            </motion.h1>

            <motion.p {...fadeUp(0.25)} className="text-lg sm:text-xl text-ink/75 leading-relaxed mb-8">
              Collège, lycée, prépa : des cours particuliers avec des étudiants et diplômés
              des grandes écoles d&apos;ingénieurs et de commerce. Dès {stats.prixDepart}&nbsp;€/h,
              et la 1ère heure est offerte.
            </motion.p>

            <motion.div {...fadeUp(0.35)} className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link href="/tarifs#booking" className="btn-primary text-base group">
                Réserver ma 1ère heure gratuite
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/profs" className="btn-secondary text-base">
                Voir les {stats.profsCount} profs
              </Link>
            </motion.div>

            {/* Preuve sociale : visages + chiffres issus de lib/stats */}
            <motion.div {...fadeUp(0.45)} className="flex flex-col sm:flex-row sm:items-center gap-4">
              <AvatarStack size={42} />
              <div className="text-sm text-ink/70 leading-snug">
                <p className="font-semibold text-ink">
                  {stats.profsCount} profs, sélectionnés un par un
                </p>
                <p>{proof.join(" · ")}</p>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp(0.55)}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/70"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-coral" aria-hidden="true" />
                Présentiel à Lyon, Lille et Paris
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Video size={14} className="text-coral" aria-hidden="true" />
                Visio partout en France
              </span>
            </motion.div>

            {/* Mobile : trois visages en bande (la mosaïque est réservée aux écrans larges) */}
            <motion.ul {...fadeUp(0.6)} className="md:hidden mt-10 grid grid-cols-[1fr_1fr_0.85fr] items-end gap-3">
              {heroProfs.map((p, i) => (
                <li key={p.name}>
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-cream-soft">
                    <Image src={p.photo} alt={`${p.name}, prof de maths MathSquads à ${p.city}`} fill sizes="33vw" className="object-cover" />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-ink leading-tight">{p.name.split(" ")[0]}</p>
                  <p className="text-[0.7rem] text-ink/60 leading-tight">{i < 2 ? "Cofondateur" : "Ingé Mines"}</p>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* ── VISAGES ── */}
          <motion.div
            className="relative hidden md:block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <div className="grid grid-cols-2 gap-5 max-w-[540px] mx-auto items-start">
              <div className="flex flex-col gap-8">
                <Portrait
                  prof={eliott}
                  subtitle="Cofondateur · emlyon"
                  className="aspect-[4/5]"
                  sizes="(min-width:1024px) 280px, 45vw"
                  priority
                />
                <FeaturedProf prof={raphael} note="notre ingé" />
              </div>
              <div className="flex flex-col gap-8 pt-6">
                <Portrait
                  prof={marin}
                  subtitle="Cofondateur · emlyon"
                  className="aspect-[4/5]"
                  sizes="(min-width:1024px) 280px, 45vw"
                  priority
                />
                <motion.div
                  className="self-center"
                  initial={{ opacity: 0, rotate: -8, y: 12 }}
                  animate={{ opacity: 1, rotate: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
                >
                  <CorrectedSheet />
                </motion.div>
              </div>
            </div>

            {/* Accolade manuscrite au-dessus des deux fondateurs */}
            <div className="absolute -top-[4.6rem] inset-x-0 mx-auto max-w-[540px] pointer-events-none text-coral-dark">
              <p className="font-hand text-[1.7rem] text-center leading-none mb-0.5 rotate-[-2deg]">
                les deux fondateurs
              </p>
              <svg aria-hidden="true" viewBox="0 0 540 38" preserveAspectRatio="none" className="w-full h-[38px]">
                <motion.path
                  d="M5 36 C 5 22, 12 19, 30 19 L 244 19 C 259 19, 266 13, 270 2 C 274 13, 281 19, 296 19 L 510 19 C 528 19, 535 22, 535 36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.8, ease: "easeInOut" }}
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
