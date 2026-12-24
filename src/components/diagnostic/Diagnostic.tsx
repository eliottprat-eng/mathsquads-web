"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { classes, type Classe } from "@/lib/diagnostic-questions";
import { lireCopie } from "@/lib/diagnostic";
import Accueil from "./Accueil";
import CopieCorrigee from "./CopieCorrigee";
import ParcoursParent from "./ParcoursParent";
import ParcoursUrgence from "./ParcoursUrgence";
import Questionnaire from "./Questionnaire";

// Tout l'état partageable vit dans l'adresse : le bouton retour, l'actualisation
// et le lien envoyé aux parents marchent sans rien enregistrer.
export default function Diagnostic() {
  const params = useSearchParams();
  const code = params.get("copie");
  const copie = lireCopie(code);
  const pour = params.get("pour");
  const niveau = classes.find((c): c is Classe => c === params.get("niveau")) ?? null;

  // Next ne remonte pas en haut quand seuls les paramètres changent : sur mobile,
  // la copie s'ouvrait au milieu. Le premier affichage reste géré par Next.
  const vue = params.toString();
  const precedente = useRef(vue);
  useEffect(() => {
    if (precedente.current === vue) return;
    precedente.current = vue;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [vue]);

  return (
    <MotionConfig reducedMotion="user">
      {copie ? (
        <CopieCorrigee key={code} copie={copie} parent={params.get("vue") === "parent"} />
      ) : pour === "eleve" && niveau ? (
        <Questionnaire key={niveau} classe={niveau} />
      ) : pour === "parent" ? (
        <ParcoursParent key={niveau} niveau={niveau} />
      ) : pour === "urgence" ? (
        <ParcoursUrgence niveau={niveau} />
      ) : (
        <Accueil lienAbime={code !== null} />
      )}
    </MotionConfig>
  );
}
