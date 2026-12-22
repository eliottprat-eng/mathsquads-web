"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { f, pente, SOMMET, useTangente } from "./useTangente";

// Repère : 116 × 150 unités SVG par unité mathématique, origine en (40 ; 690).
const U = 116;
const V = 150;
const X0 = 40;
const Y0 = 690;
const px = (x: number) => X0 + x * U;
const py = (y: number) => Y0 - y * V;

// Une cubique est exactement une courbe de Bézier : pas d'échantillonnage.
const COURBE = `M${px(0)} ${py(0)} C${px(2)} ${py(0)} ${px(4)} ${py(9)} ${px(6)} ${py(0)}`;

const nombre = (n: number) =>
  (Math.round(n * 10) / 10 || 0).toLocaleString("fr-FR");

function remarque(x: number, touche: boolean, secondes: number | null): [string, string] {
  const p = pente(x);
  if (!touche) return ["Attrape le point,", "et monte au sommet."];
  if (x === SOMMET)
    return ["Pente zéro, c'est le sommet\u00a0!", `La dérivée, c'est ça. Compris en\u00a0${secondes ?? 1}\u00a0s.`];
  if (x < 0.15) return ["À plat aussi…", "mais là, c'est un creux."];
  if (p < 0) return ["Pente négative :", "tu redescends. Reviens un peu."];
  if (p > 0.9) return ["Ça grimpe !", "Regarde la pente en rouge."];
  return x > 2 ? ["Ça monte de moins en moins…", "tu y es presque."] : ["C'est parti,", "continue vers la droite."];
}

export default function CourbeInteractive() {
  const { x, touche, secondes, deplacer } = useTangente();
  const svg = useRef<SVGSVGElement>(null);

  const p = pente(x);
  const auSommet = x === SOMMET;
  const [cx, cy] = [px(x), py(f(x))];
  // Demi-longueur constante de la tangente, quelle que soit la pente.
  const pd = (p * V) / U; // pente à l'écran
  const dx = 175 / Math.hypot(1, pd);
  const [ligne1, ligne2] = remarque(x, touche, secondes);

  const versX = (e: PointerEvent) => {
    const m = svg.current?.getScreenCTM();
    return m ? ((e.clientX - m.e) / m.a - X0) / U : x;
  };
  const surPointeur = (e: PointerEvent<SVGSVGElement>) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    deplacer(versX(e), true);
  };
  const surClavier = (e: KeyboardEvent) => {
    const pas = { ArrowRight: 0.2, ArrowUp: 0.2, ArrowLeft: -0.2, ArrowDown: -0.2 }[e.key];
    if (pas === undefined) return;
    e.preventDefault();
    deplacer(Math.round((x + pas) * 5) / 5);
  };

  return (
    <div id="courbe" className="relative select-none">
      {/* Remarque du prof : au-dessus du dessin sur mobile, sous la bosse sur grand écran */}
      <p
        aria-live="polite"
        className="relative z-10 flex min-h-[6.2rem] flex-col justify-end pb-2 md:min-h-[4rem] md:justify-center md:pb-0 text-center font-hand text-[1.7rem] font-bold leading-[1.1] text-ink md:pointer-events-none md:absolute md:left-[65%] md:top-[33.5%] md:w-[33%] md:-translate-x-1/2 md:text-[clamp(1.25rem,2vw,1.8rem)]"
      >
        <span>{ligne1}</span>{" "}
        <span className={auSommet ? "text-coral-deep" : "text-ink/75"}>{ligne2}</span>
      </p>

      <div className="relative">
        <Image
          src="/profs/fondateurs.webp"
          alt="Eliott Prat et Marin Delzoppo, fondateurs de MathSquads"
          width={760}
          height={560}
          priority
          sizes="(min-width:1024px) 360px, 48vw"
          className="pointer-events-none absolute bottom-[6.6%] left-[65%] w-[48%] -translate-x-1/2"
        />

        <svg
          ref={svg}
          viewBox="0 0 760 740"
          className="relative w-full cursor-grab touch-pan-y overflow-visible active:cursor-grabbing"
          onPointerDown={surPointeur}
          onPointerMove={surPointeur}
        >
          <g className="text-ink" fill="none" stroke="currentColor">
            <path d={`M-1500 ${Y0}H1500`} strokeWidth="2.5" />
            <path d={`M${X0} 740V40`} strokeWidth="2.5" opacity="0.25" />
            <path d={COURBE} strokeWidth="5" strokeLinecap="round" opacity="0.28" />
          </g>
          <g className="font-hand text-ink/60" fill="currentColor" fontSize="26" textAnchor="middle">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <text key={n} x={px(n)} y={Y0 + 34}>{n}</text>
            ))}
          </g>

          {/* Le chemin déjà parcouru passe au corail */}
          <clipPath id="parcouru">
            <rect x={-20} y={-60} width={cx + 20} height={860} />
          </clipPath>
          <path d={COURBE} clipPath="url(#parcouru)" className="text-coral" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />

          {x < 2.4 && (
            <path d={`M${cx} ${cy}V${Y0}`} className="text-ink/30" stroke="currentColor" strokeWidth="2" strokeDasharray="6 8" />
          )}
          <path
            d={`M${cx - dx} ${cy + dx * pd}L${cx + dx} ${cy - dx * pd}`}
            className={auSommet ? "text-sage" : "text-coral-dark"}
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <text
            x={p < 0 ? Math.min(cx + 30, 640) : auSommet ? cx : cx - 34}
            y={cy - (auSommet ? 74 : 30)}
            textAnchor={auSommet ? "middle" : p < 0 ? "start" : "end"}
            className={`stroke-cream font-hand font-bold [paint-order:stroke] ${auSommet ? "text-sage" : "text-coral-deep"}`}
            fill="currentColor"
            strokeWidth="10"
            fontSize="38"
          >
            pente = {nombre(p)}
          </text>

          <g
            role="slider"
            tabIndex={0}
            aria-label="Point sur la courbe"
            aria-valuemin={0}
            aria-valuemax={6}
            aria-valuenow={x}
            aria-valuetext={`x = ${nombre(x)}, pente ${nombre(p)}`}
            onKeyDown={surClavier}
            transform={`translate(${cx} ${cy})`}
            className="group outline-none"
          >
            {!touche && (
              <motion.circle
                r="20"
                className="fill-coral/40 motion-reduce:hidden"
                animate={{ scale: [1, 2.2], opacity: [0.7, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <circle r="34" className="fill-transparent group-focus-visible:fill-coral/20" />
            <circle r="19" className={`stroke-white ${auSommet ? "fill-sage" : "fill-coral"}`} strokeWidth="5" />
          </g>

          {auSommet && (
            <g className="text-gold" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
              {[-150, -120, -90, -60, -30].map((a) => (
                <motion.path
                  key={a}
                  d="M34 0H62"
                  transform={`translate(${cx} ${cy}) rotate(${a})`}
                  initial={{ pathLength: 0, opacity: 1 }}
                  animate={{ pathLength: [0, 1], opacity: [1, 0] }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              ))}
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
