import type { Metadata } from "next";
import Script from "next/script";
import Audience from "@/components/Audience";
import { Caveat, Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, site } from "@/lib/site";
import { organizationSchema, websiteSchema, foundersSchema } from "@/lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Écriture manuscrite, réservée aux annotations (notes de prof, numéros d'étapes) :
// jamais pour du texte courant ni des titres.
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Preuve pour Trustpilot que le domaine est à nous.
  other: { "trustpilot-one-time-domain-verification-id": "813f44f3-a1bb-4af5-82a2-e9c2a61f5fc2" },
  title: {
    default: "MathSquads — Cours particuliers de maths dès 20€/h",
    template: "%s | MathSquads",
  },
  description:
    "Cours particuliers de maths avec des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille, Paris et Colombes. 1ère heure offerte.",
  applicationName: site.name,
  // Pas de `alternates.canonical` ici : un canonical défini au layout racine est
  // hérité par toute page qui n'en déclare pas, qui se déclarerait alors
  // canonique vers "/". Chaque page porte le sien.
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: site.name,
    title: "MathSquads — Cours particuliers de maths dès 20€/h",
    description:
      "Des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille, Paris et Colombes. 1ère heure offerte.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MathSquads — Cours particuliers de maths dès 20€/h",
    description:
      "Des profs issus des grandes écoles d'ingénieurs et de commerce. Visio partout en France, présentiel à Lyon, Lille, Paris et Colombes. 1ère heure offerte.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${inter.variable} ${poppins.variable} ${caveat.variable}`}>
      <body className="antialiased">
        <JsonLd data={[organizationSchema(), websiteSchema(), ...foundersSchema()]} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* Vercel Web Analytics : sans cookie, à activer dans le tableau de bord Vercel (onglet Analytics). */}
        <Audience />
        {/* Chatbot Causerie (bulle flottante). Apparence et connaissances se règlent sur dashboard.causeriebot.com, pas ici. */}
        <Script
          src="https://dashboard.causeriebot.com/widget.js"
          data-id="594eba6d-0032-4369-928b-c69216cf405f"
          data-url="https://dashboard.causeriebot.com"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
