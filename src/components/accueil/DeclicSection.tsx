"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import CarreSvg from "./CarreSvg";
import { valider } from "@/lib/copie";

const etapes = [
  {
    titre: "Une erreur qu'on corrige tout le temps.",
    texte: "(a + b)² = a² + b². C'est faux. On t'a sûrement dit d'apprendre la bonne formule par cœur.",
  },
  {
    titre: "Nous, on te la dessine.",
    texte: "(a + b)², c'est l'aire d'un carré. Son côté mesure a, plus b.",
  },
  {
    titre: "Range a² et b² dedans.",
    texte: "Ils ne remplissent pas le carré. Il reste deux trous.",
  },
  {
    titre: "Et voilà ton 2ab.",
    texte: "Deux rectangles de a par b. Tu n'as plus rien à retenir : tu l'as vu.",
  },
];

// Tableau bleu nuit épinglé : le défilement déroule l'explication.
export default function DeclicSection() {
  const zone = useRef<HTMLElement>(null);
  const [etape, setEtape] = useState(0);
  const [a, setA] = useState(3);
  const { scrollYProgress } = useScroll({ target: zone, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = Math.min(3, Math.floor(v * 4.2));
    setEtape(n);
    if (n === 3) valider("declic");
  });

  const b = 5 - a;

  return (
    <section ref={zone} id="declic" aria-label="Une explication MathSquads" className="relative h-[380vh] bg-ink-900 text-white">
      <div className="quadrillage-tableau sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_1fr] items-center gap-x-16 gap-y-2 px-5 pb-24 pt-20 sm:px-8 lg:h-auto lg:grid-cols-[1fr_1fr] lg:grid-rows-1 lg:pb-0 lg:pt-20">
          <ol className="relative min-h-[11.5rem] lg:min-h-0 lg:space-y-9">
            {etapes.map((e, i) => (
              <li
                key={e.titre}
                aria-current={i === etape ? "step" : undefined}
                className={`absolute inset-x-0 top-0 transition-all duration-500 lg:static ${
                  i === etape ? "opacity-100" : "translate-y-2 opacity-0 lg:translate-y-0 lg:opacity-30"
                }`}
              >
                <h2 className="mb-2 font-display text-[1.75rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[2.6rem]">
                  {e.titre}
                </h2>
                <p className="max-w-md text-base leading-relaxed text-white/80 sm:text-lg">{e.texte}</p>
              </li>
            ))}
          </ol>

          <div className="flex h-full min-h-0 flex-col justify-center lg:h-auto">
            <p className="relative mx-auto mb-2 w-fit whitespace-nowrap font-hand text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-tight">
              (a + b)² = a² + b²
              <span className={`inline-block overflow-hidden whitespace-nowrap align-bottom text-coral-light transition-[max-width] duration-700 ${etape === 3 ? "max-w-[6em]" : "max-w-0"}`}>
                &nbsp;+ 2ab
              </span>
              <svg aria-hidden="true" viewBox="0 0 300 30" preserveAspectRatio="none" className={`absolute -inset-x-3 top-1/3 h-1/2 text-coral transition-opacity duration-500 ${etape === 3 ? "opacity-0" : "opacity-100"}`}>
                <path d="M4 24C80 14 190 10 296 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </p>
            <div className="mx-auto min-h-0 w-full max-w-[25rem] flex-1 lg:max-w-[30rem] lg:flex-none">
              <CarreSvg etape={etape} a={a} />
            </div>
            <div className={`mx-auto mt-1 w-full max-w-[26rem] transition-opacity duration-500 ${etape === 3 ? "opacity-100" : "pointer-events-none opacity-0"}`}>
              <label htmlFor="cote-a" className="mb-1 block text-center text-sm text-white/80">
                Change la coupe, ça marche toujours :
              </label>
              <input
                id="cote-a"
                type="range"
                min={1.5}
                max={3.5}
                step={0.5}
                value={a}
                tabIndex={etape === 3 ? 0 : -1}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-coral"
              />
              <p className="text-center font-hand text-2xl font-bold tabular-nums">
                {[a * a, b * b, 2 * a * b].map((n) => n.toLocaleString("fr-FR")).join(" + ")} = 25 = 5²
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
