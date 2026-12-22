"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { valider } from "@/lib/copie";

// f(x) = x²(6 - x)/8 sur [0 ; 6] : un creux en 0, un sommet en (4 ; 4).
export const f = (x: number) => (x * x * (6 - x)) / 8;
export const pente = (x: number) => (12 * x - 3 * x * x) / 8;
export const SOMMET = 4;

const DEPART = 0.4;
const REPOS = 1.4;
const arrondi = (x: number) => Math.round(Math.min(6, Math.max(0, x)) * 100) / 100;

/** Position du point sur la courbe, et temps mis par le visiteur pour atteindre le sommet. */
export function useTangente() {
  const [x, setX] = useState(DEPART);
  const [touche, setTouche] = useState(false);
  const [secondes, setSecondes] = useState<number | null>(null);
  const debut = useRef<number | null>(null);
  const intro = useRef<{ stop: () => void } | null>(null);
  const sansAnimation = useReducedMotion();

  // À l'arrivée, le point avance tout seul un peu : on comprend qu'il se déplace.
  useEffect(() => {
    if (sansAnimation) return;
    intro.current = animate(DEPART, REPOS, {
      duration: 1.8,
      delay: 0.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setX,
    });
    return () => intro.current?.stop();
  }, [sansAnimation]);

  const deplacer = (brut: number, aimant = false) => {
    intro.current?.stop();
    debut.current ??= performance.now();
    const cible = aimant && Math.abs(brut - SOMMET) < 0.1 ? SOMMET : arrondi(brut);
    setX(cible);
    setTouche(true);
    if (cible === SOMMET && secondes === null) {
      setSecondes(Math.max(1, Math.round((performance.now() - debut.current) / 1000)));
      valider("courbe");
    }
  };

  return { x, touche, secondes, deplacer };
}
