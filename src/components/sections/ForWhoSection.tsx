"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { readableAccent } from "@/lib/palette";

const profiles = [
  {
    title: "Collège",
    subtitle: "Rattraper son retard, préparer le Brevet",
    details: "Dès 20€/h · Lyon, Lille, Paris & visio",
    href: "/college-lycee",
    color: "#1B2A44",
    levels: "6ème à 3ème",
  },
  {
    title: "Lycée",
    subtitle: "Progresser vite, réussir le Bac",
    details: "Dès 20€/h · Lyon, Lille, Paris & visio",
    href: "/college-lycee",
    color: "#E1613E",
    levels: "2nde à Terminale",
  },
  {
    title: "CPGE & Post-bac",
    subtitle: "Tenir le rythme, viser les concours",
    details: "Dès 25€/h · Lyon, Lille, Paris & visio",
    href: "/cpge-postbac",
    color: "#4F7A5E",
    levels: "Prépa & au-delà",
  },
];

export default function ForWhoSection() {
  return (
    <section className="relative py-24 overflow-hidden bg-cream-soft">
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <div className="section-tag mb-4">Pour qui ?</div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight">
            Du collège à la prépa.
          </h2>
        </ScrollReveal>

        {/* Mobile: horizontal scroll, Desktop: grid */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {profiles.map((profile, i) => (
            <ScrollReveal key={i} delay={i * 0.1} className="flex-shrink-0 w-72 snap-center lg:w-auto">
              <motion.div
                className="card p-7 h-full flex flex-col gap-5 group cursor-pointer relative overflow-hidden"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >

                <div className="relative flex-1">
                  <div className="font-hand text-2xl leading-none mb-2" style={{ color: readableAccent(profile.color) }}>{profile.levels}</div>
                  <h3 className="font-display font-bold text-xl text-ink mb-2">{profile.title}</h3>
                  <p className="text-ink/70 text-sm leading-relaxed mb-3">{profile.subtitle}</p>
                  <p className="text-xs font-semibold" style={{ color: readableAccent(profile.color) }}>{profile.details}</p>
                </div>

                <Link
                  href={profile.href}
                  className="relative inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 group-hover:gap-3"
                  style={{ color: readableAccent(profile.color) }}
                >
                  En savoir plus
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
