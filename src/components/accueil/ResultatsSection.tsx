"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/testimonials";

const lucas = testimonials.find((t) => t.id === "lucas")!;
const autres = testimonials.filter((t) => t.id !== "lucas");

// Seules deux notes sont connues (septembre et mars) : le graphique relie ces
// deux points, sans inventer de valeurs entre les deux.
const Y = (note: number) => 330 - note * 15;

export default function ResultatsSection() {
  return (
    <section id="resultats" className="overflow-hidden bg-cream-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl">
              De 8 à 16 en six mois.
            </h2>
            <svg viewBox="0 0 700 370" role="img" aria-label="La moyenne de Lucas en maths : 8 en septembre, 16 en mars" className="mt-8 w-full overflow-visible">
              {[0, 10, 20].map((n) => (
                <g key={n} className="text-ink">
                  <path d={`M40 ${Y(n)}H700`} stroke="currentColor" strokeWidth="1.5" opacity={n ? 0.14 : 0.6} />
                  <text x="26" y={Y(n) + 7} textAnchor="end" fontSize="20" className="fill-ink/60 font-hand">{n}</text>
                </g>
              ))}
              <motion.path
                d={`M110 ${Y(8)}C300 ${Y(8)} 400 ${Y(16)} 590 ${Y(16)}`}
                className="text-coral"
                fill="none"
                stroke="currentColor"
                strokeWidth="9"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
              />
              {[
                { x: 110, n: 8, mois: "septembre", delai: 0 },
                { x: 590, n: 16, mois: "mars", delai: 1.35 },
              ].map((p) => (
                <motion.g key={p.n} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ delay: p.delai, duration: 0.35 }}>
                  <circle cx={p.x} cy={Y(p.n)} r="15" className="fill-coral stroke-cream-soft" strokeWidth="6" />
                  <text x={p.x} y={Y(p.n) - 30} textAnchor="middle" fontSize="76" className="fill-ink font-display font-bold tracking-tighter">{p.n}</text>
                  <text x={p.x} y="362" textAnchor="middle" fontSize="28" className="fill-ink/70 font-hand font-bold">{p.mois}</text>
                </motion.g>
              ))}
            </svg>
          </div>
          <figure className="lg:pb-10">
            <blockquote className="font-display text-xl font-medium leading-[1.45] tracking-[-0.015em] text-ink sm:text-2xl">
              {lucas.quote}
            </blockquote>
            <figcaption className="mt-5 text-ink/70">
              <span className="font-semibold text-ink">{lucas.name}</span>, {lucas.grade.toLowerCase()}
            </figcaption>
          </figure>
        </div>

        <ul className="mt-20 border-t border-ink/15">
          {autres.map((t) => (
            <li key={t.id} className="grid gap-x-12 gap-y-4 border-b border-ink/15 py-9 md:grid-cols-[19rem_1fr]">
              <div>
                <p className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-coral-deep sm:text-3xl">{t.result}</p>
                <p className="mt-2 text-sm leading-snug text-ink/70">
                  <span className="font-semibold text-ink">{t.name}</span>
                  <br />
                  {t.grade.replace(" → ", ", ")}
                </p>
              </div>
              <blockquote className="max-w-2xl leading-relaxed text-ink/85 sm:text-lg">{t.quote}</blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
