"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { track } from "@vercel/analytics";

/** Envoie la copie aux parents : menu de partage du téléphone, sinon lien copié. */
export default function Partager({ code }: { code: string }) {
  const [etat, setEtat] = useState<"pret" | "copie" | "manuel">("pret");
  const chemin = `/diagnostic?copie=${code}&vue=parent`;

  const envoyer = async () => {
    const url = window.location.origin + chemin;
    track("diagnostic_partage");
    if (navigator.share) {
      try {
        await navigator.share({ title: "Mon diagnostic de maths", text: "J'ai fait le diagnostic MathSquads. Voilà ce qui me bloque, et ce qu'on ferait pendant la première heure (offerte).", url });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setEtat("copie");
    } catch {
      setEtat("manuel");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <button type="button" onClick={envoyer} className="btn-primary">
        {etat === "copie" ? <Check size={18} aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
        {etat === "copie" ? "Lien copié" : "Envoyer à mes parents"}
      </button>
      <span role="status" className="text-base text-ink/75">
        {etat === "copie" && "Colle-le dans un message. Ils verront ta copie et le plan de la première heure."}
        {etat === "manuel" && (
          <>Copie ce lien : <span className="select-all break-all font-semibold text-ink">{window.location.origin + chemin}</span></>
        )}
      </span>
    </div>
  );
}
