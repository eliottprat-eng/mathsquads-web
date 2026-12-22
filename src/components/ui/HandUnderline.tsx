"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Mot souligné d'un trait manuscrit qui se dessine à l'affichage. */
export default function HandUnderline({
  children,
  after,
  delay = 0.6,
}: {
  children: ReactNode;
  /** Ponctuation collée au mot souligné (jamais renvoyée seule à la ligne). */
  after?: string;
  delay?: number;
}) {
  return (
    <span className="whitespace-nowrap">
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className="absolute left-0 -bottom-[0.13em] w-full h-[0.32em] text-coral"
      >
        <motion.path
          d="M4 14 C 60 6, 120 4, 180 8 S 270 14, 296 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay, ease: "easeInOut" }}
        />
      </svg>
    </span>
    {after}
    </span>
  );
}
