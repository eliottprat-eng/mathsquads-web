import Link from "next/link";
import { ArrowRight } from "lucide-react";

const quickLinks = [
  { label: "Accueil", href: "/" },
  { label: "Nos profs", href: "/profs" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Collège & Lycée", href: "/college-lycee" },
  { label: "CPGE & Post-bac", href: "/cpge-postbac" },
];

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-cream">
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 pt-28 pb-20">
        <p className="font-hand text-3xl text-coral-dark rotate-[-3deg] mb-2">erreur de calcul…</p>
        <p className="font-display font-bold text-coral leading-none mb-6" style={{ fontSize: "clamp(5rem, 14vw, 9rem)" }}>
          404
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight mb-4">
          Cette page n&apos;existe pas.
        </h1>
        <p className="text-lg text-ink/70 mb-8">Tu cherches peut-être l&apos;une de ces pages :</p>
        <nav aria-label="Pages principales" className="flex flex-wrap gap-2 mb-10">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-full border border-ink/15 bg-white text-ink font-medium hover:border-coral hover:text-coral-deep transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/tarifs#booking" className="btn-primary group">
          Réserver ma 1ère heure gratuite
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
