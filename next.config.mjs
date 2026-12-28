const isDev = process.env.NODE_ENV === "development";

// Liste blanche : le navigateur refuse tout script, envoi de données ou cadre
// vers un hôte absent d'ici. Nouveau service externe (chat, vidéo, mesure
// d'audience) = l'ajouter ici, sinon il sera bloqué en silence.
// 'unsafe-inline' reste nécessaire : les pages sont statiques, donc sans nonce
// possible. À remplacer par un nonce si le site gère un jour des comptes.
const CAUSERIE = "https://dashboard.causeriebot.com";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${CAUSERIE}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  `font-src 'self' data: ${CAUSERIE}`,
  `media-src 'self' blob: ${CAUSERIE}`,
  `connect-src 'self' https://script.google.com https://script.googleusercontent.com https://formsubmit.co ${CAUSERIE}${isDev ? " ws:" : ""}`,
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Micro laissé au site : le chat Causerie propose la dictée vocale.
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), payment=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // ── Canonicalisation de l'hôte ───────────────────────────────────────
      // Toutes les URL canoniques du site pointent vers www.mathsquads.com.
      // Sans cette règle, si le domaine nu répond aussi en 200, Google voit
      // deux sites identiques et dilue l'indexation. Placée en premier pour
      // que le domaine nu soit redirigé en un seul saut.
      // Ne se déclenche que pour l'hôte exact "mathsquads.com" : l'hôte www
      // ne correspond pas, donc pas de boucle de redirection.
      {
        source: "/:path*",
        has: [{ type: "host", value: "mathsquads.com" }],
        destination: "https://www.mathsquads.com/:path*",
        permanent: true,
      },

      // ── Accueil ──────────────────────────────────────────────────────────
      { source: "/home",        destination: "/", permanent: true },
      { source: "/accueil",     destination: "/", permanent: true },
      { source: "/index",       destination: "/", permanent: true },
      { source: "/blank-1",     destination: "/", permanent: true },
      { source: "/blank_1",     destination: "/", permanent: true },
      { source: "/copy-of",     destination: "/", permanent: true },

      // ── Profs ────────────────────────────────────────────────────────────
      { source: "/vos-profs",   destination: "/profs", permanent: true },
      { source: "/nos-profs",   destination: "/profs", permanent: true },
      { source: "/professeurs", destination: "/profs", permanent: true },
      { source: "/equipe",      destination: "/profs", permanent: true },

      // ── Niveaux ──────────────────────────────────────────────────────────
      { source: "/la-prepa-maths",       destination: "/cpge-postbac",   permanent: true },
      { source: "/la-pr%C3%A9pa-maths",  destination: "/cpge-postbac",   permanent: true },
      { source: "/prepa",                destination: "/cpge-postbac",   permanent: true },
      { source: "/cpge",                 destination: "/cpge-postbac",   permanent: true },
      { source: "/college",              destination: "/college-lycee",  permanent: true },
      { source: "/lycee",                destination: "/college-lycee",  permanent: true },

      // ── Tarifs ───────────────────────────────────────────────────────────
      { source: "/nos-tarifs",  destination: "/tarifs", permanent: true },
      { source: "/tarif",       destination: "/tarifs", permanent: true },
      { source: "/prix",        destination: "/tarifs", permanent: true },
      { source: "/reservation", destination: "/tarifs", permanent: true },
      { source: "/reserver",    destination: "/tarifs", permanent: true },
      { source: "/booking",     destination: "/tarifs", permanent: true },
      { source: "/services-5",  destination: "/tarifs", permanent: true },
      { source: "/services_5",  destination: "/tarifs", permanent: true },
      { source: "/services-5-1", destination: "/tarifs", permanent: true },
      { source: "/contact",     destination: "/tarifs", permanent: true },
      { source: "/contact-8",   destination: "/tarifs", permanent: true },

      // ── Villes (anciennes fiches service Wix) ────────────────────────────
      { source: "/service-page/lille", destination: "/cours-maths-lille", permanent: true },

      // ── Recrutement ──────────────────────────────────────────────────────
      { source: "/rejoindre",    destination: "/devenir-prof", permanent: true },
      { source: "/recrutement",  destination: "/devenir-prof", permanent: true },
      { source: "/candidature",  destination: "/devenir-prof", permanent: true },

      // ── Pages légales ────────────────────────────────────────────────────
      { source: "/politique-de-confidentialite", destination: "/confidentialite", permanent: true },
      { source: "/privacy",                      destination: "/confidentialite", permanent: true },
    ];
  },

  images: {
    formats: ["image/avif", "image/webp"],
    // Next 16 n'accepte plus que les qualités listées ici : 90 sert aux
    // vignettes des fiches profs (ProfCard).
    qualities: [75, 90],
  },
};

export default nextConfig;
