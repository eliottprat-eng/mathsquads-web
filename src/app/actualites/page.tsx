import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { getArticles, formatDate } from "@/lib/actualites";

const title = "Actualités des maths et de l'école : réformes, examens, concours";
const description =
  "Réformes du bac et du brevet, Parcoursup, concours, résultats des évaluations et découvertes mathématiques : l'actualité expliquée aux parents et aux élèves par MathSquads.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/actualites" },
  openGraph: { title, description, url: "/actualites" },
  twitter: { title, description },
};

export default function ActualitesPage() {
  const articles = getArticles();
  return (
    <>
      <PageHero
        eyebrow="Actualités"
        title="Ce qui change en maths, expliqué simplement."
        lead={
          <p>
            Réformes, examens, concours, découvertes : chaque article part de sources officielles et dit
            concrètement ce que ça change pour votre enfant.
          </p>
        }
      />

      <section className="pb-24 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {articles.length === 0 ? (
            <p className="text-ink/70">Les premiers articles arrivent très bientôt.</p>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/actualites/${a.slug}`}
                    className="card group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <p className="mb-3 text-xs font-semibold text-coral-deep">
                      {a.category} · <time dateTime={a.date}>{formatDate(a.date)}</time>
                    </p>
                    <h2 className="mb-3 font-display text-xl font-bold leading-snug text-ink">{a.title}</h2>
                    <p className="mb-5 flex-1 text-ink/70 leading-relaxed">{a.description}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                      Lire l&apos;article
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
