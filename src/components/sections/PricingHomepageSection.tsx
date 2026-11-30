"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Video, ArrowRight, Gift } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const pricingCards = [
  {
    title: "Présentiel",
    place: "Lyon & Lille",
    online: false,
    color: "#1B2A44",
    featured: false,
    prices: [
      { level: "Collège", price: "20€/h" },
      { level: "Lycée", price: "25€/h" },
      { level: "CPGE / Post-bac", price: "30€/h" },
    ],
  },
  {
    title: "Présentiel",
    place: "Paris",
    online: false,
    color: "#4F7A5E",
    featured: false,
    prices: [
      { level: "Collège", price: "25€/h" },
      { level: "Lycée", price: "30€/h" },
      { level: "CPGE / Post-bac", price: "35€/h" },
    ],
  },
  {
    title: "En visio",
    place: "Partout en France",
    online: true,
    color: "#E1613E",
    featured: true,
    prices: [
      { level: "Collège", price: "20€/h" },
      { level: "Lycée", price: "20€/h" },
      { level: "CPGE / Post-bac", price: "25€/h" },
    ],
  },
];

export default function PricingHomepageSection() {
  return (
    <section id="tarifs-apercu" className="relative py-24 overflow-hidden bg-cream-soft">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <SectionLabel label="Nos tarifs" />
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight">
            Des tarifs clairs, à l&apos;heure.
          </h2>
          <p className="mt-4 text-ink/70 text-lg">
            Sans frais cachés. Sans engagement. La première heure est offerte.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {pricingCards.map((card, i) => (
            <ScrollReveal key={i} delay={i * 0.1} direction="up">
              <motion.div
                className={`relative card p-7 flex flex-col gap-5 h-full ${
                  card.featured ? "ring-2 ring-coral/30" : ""
                }`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                {card.featured && (
                  <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-coral-dark text-white text-xs font-semibold">
                    Le plus choisi
                  </span>
                )}
                <div>
                  <p className="inline-flex items-center gap-1.5 text-sm text-ink/70 mb-1">
                    {card.online ? (
                      <Video size={14} className="text-coral" aria-hidden="true" />
                    ) : (
                      <MapPin size={14} className="text-coral" aria-hidden="true" />
                    )}
                    {card.place}
                  </p>
                  <h3 className="font-display font-bold text-2xl text-ink">{card.title}</h3>
                </div>

                <div className="flex flex-col gap-2 flex-1">
                  {card.prices.map((p, j) => (
                    <div
                      key={j}
                      className="flex items-center justify-between py-2.5 border-b border-ink/8 last:border-0"
                    >
                      <span className="text-ink/70 text-sm">{p.level}</span>
                      <span className="font-display font-bold text-lg text-ink">{p.price}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Banner */}
        <ScrollReveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 card px-6 py-5">
            <div className="flex items-center gap-3">
              <Gift size={20} className="text-gold flex-shrink-0" />
              <p className="text-ink/70 text-sm font-medium">
                <span className="text-ink font-bold">1ère heure offerte</span>{" "}
                pour tous les nouveaux élèves. Sans engagement, remboursé si tu n&apos;es pas satisfait.
              </p>
            </div>
            <Link href="/tarifs#booking" className="btn-primary flex-shrink-0 text-sm group">
              Réserver ma 1ère heure
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <nav aria-label="Cours de maths par ville" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/70">
          <span className="font-semibold text-ink">Le détail par ville :</span>
          <Link href="/cours-maths-en-ligne-lyon" className="underline underline-offset-4 decoration-ink/25 hover:decoration-coral">Lyon</Link>
          <Link href="/cours-maths-paris" className="underline underline-offset-4 decoration-ink/25 hover:decoration-coral">Paris</Link>
          <Link href="/cours-maths-lille" className="underline underline-offset-4 decoration-ink/25 hover:decoration-coral">Lille</Link>
          <Link href="/tarifs" className="underline underline-offset-4 decoration-ink/25 hover:decoration-coral">Tous les tarifs</Link>
        </nav>
      </div>
    </section>
  );
}
