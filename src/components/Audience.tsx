"use client";

import { Analytics } from "@vercel/analytics/next";

/** Mesure d'audience Vercel, sans les réponses du diagnostic que contient l'adresse de /diagnostic. */
export default function Audience() {
  return <Analytics beforeSend={(e) => (e.url.includes("/diagnostic?") ? { ...e, url: e.url.split("?")[0] } : e)} />;
}
