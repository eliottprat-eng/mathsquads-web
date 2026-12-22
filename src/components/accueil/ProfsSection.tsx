"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { teamProfs, shortSchool } from "@/lib/featured-profs";

// Chaque prof se présente par sa façon d'expliquer (sa bio), pas par une vignette.
export default function ProfsSection() {
  const [i, setI] = useState(0);
  const prof = teamProfs[i];

  return (
    <section id="profs" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="mb-12 max-w-5xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl">
          {teamProfs.length} profs, {teamProfs.length} façons d&apos;expliquer. <br className="hidden lg:block" />
          Trouve la tienne.
        </h2>

        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,23rem)_1fr] md:gap-14">
          <div className="relative aspect-[4/5] w-full max-w-[17rem] overflow-hidden rounded-2xl bg-cream-soft md:max-w-none">
            <AnimatePresence initial={false}>
              <motion.div key={prof.name} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}>
                <Image src={prof.photo} alt={`${prof.name}, prof de maths MathSquads à ${prof.city}`} fill sizes="(min-width:768px) 370px, 272px" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div key={prof.name} id="fiche-prof" aria-live="polite" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: "easeOut" }} className="md:min-h-[27rem] lg:min-h-[25rem]">
            <blockquote className="mb-8 font-display text-[1.35rem] font-medium leading-[1.4] tracking-[-0.02em] text-ink sm:text-[1.7rem] lg:text-[2rem] lg:leading-[1.32]">
              {prof.bio}
            </blockquote>
            <p className="font-display text-xl font-bold text-ink">{prof.name}</p>
            <p className="text-ink/70">{shortSchool(prof)}, {prof.city}</p>
            <p className="mt-1 font-hand text-2xl font-bold text-coral-deep">{prof.coursesCount ? `${prof.coursesCount} cours donnés` : "Nouveau dans l'équipe"}</p>
          </motion.div>
        </div>

        <ul className="-mx-5 mt-10 flex gap-2.5 overflow-x-auto px-5 pb-3 pt-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {teamProfs.map((p, n) => (
            <li key={p.name} className="flex-shrink-0">
              <button
                type="button"
                onClick={() => setI(n)}
                aria-pressed={n === i}
                aria-label={`Voir ${p.name}`}
                className={`relative block h-[4.5rem] w-[4.5rem] overflow-hidden rounded-2xl transition-all duration-300 ${
                  n === i ? "ring-4 ring-coral" : "opacity-60 grayscale hover:-translate-y-1 hover:opacity-100 hover:grayscale-0"
                }`}
              >
                <Image src={p.photo} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <Link href="/profs" className="group mt-8 inline-flex items-center gap-2 font-semibold text-ink underline decoration-coral decoration-2 underline-offset-8 hover:text-coral-deep">
          Toute l&apos;équipe en détail
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
