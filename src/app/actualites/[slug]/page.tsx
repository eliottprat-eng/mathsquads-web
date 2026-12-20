import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getArticle, getArticles, formatDate, renderMarkdown } from "@/lib/actualites";
import { site, absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const url = `/actualites/${a.slug}`;
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: url, types: { "application/rss+xml": "/actualites/feed.xml" } },
    openGraph: { type: "article", title: a.title, description: a.description, url, publishedTime: a.date },
    twitter: { title: a.title, description: a.description },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  const others = getArticles().filter((o) => o.slug !== a.slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: "fr-FR",
    image: absoluteUrl("/opengraph-image"),
    articleSection: a.category,
    mainEntityOfPage: absoluteUrl(`/actualites/${a.slug}`),
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": `${site.url}/#organization` },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Actualités", item: absoluteUrl("/actualites") },
      { "@type": "ListItem", position: 3, name: a.title, item: absoluteUrl(`/actualites/${a.slug}`) },
    ],
  };

  return (
    <>
      <JsonLd data={[schema, breadcrumb]} />
      <article className="bg-cream pt-28 pb-16 lg:pt-36">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Link
            href="/actualites"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 hover:text-ink"
          >
            <ArrowLeft size={16} /> Toutes les actualités
          </Link>
          <p className="mb-4 text-sm font-semibold text-coral-deep">
            {a.category} · <time dateTime={a.date}>{formatDate(a.date)}</time>
          </p>
          <h1
            className="mb-6 font-display font-bold leading-[1.1] text-ink"
            style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}
          >
            {a.title}
          </h1>
          <p className="mb-10 text-lg leading-relaxed text-ink/75 sm:text-xl">{a.description}</p>
          <div
            className="text-[1.0625rem] leading-relaxed text-ink/85 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-coral/50 [&_a]:underline-offset-4 hover:[&_a]:decoration-coral [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_li]:mb-2 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-6 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(a.body) }}
          />

          <aside className="card mt-14 p-7 sm:p-8">
            <p className="section-tag mb-3">Besoin d&apos;un coup de main ?</p>
            <p className="mb-6 font-display text-2xl font-bold leading-snug text-ink">
              Un prof de grande école pour reprendre les maths, du collège à la prépa.
            </p>
            <Link href="/tarifs#booking" className="btn-primary group">
              Réserver ma 1ère heure gratuite
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-5 text-sm text-ink/70 [&_a]:underline [&_a]:decoration-coral/50 [&_a]:underline-offset-4">
              À domicile ou en visio :{" "}
              <Link href="/cours-maths-paris">cours particuliers de maths à Paris</Link>,{" "}
              <Link href="/cours-maths-en-ligne-lyon">à Lyon</Link> et{" "}
              <Link href="/cours-maths-lille">à Lille</Link>.
            </p>
          </aside>
        </div>
      </article>

      {others.length > 0 && (
        <section className="bg-cream-soft py-16">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <h2 className="mb-6 font-display text-2xl font-bold text-ink">À lire aussi</h2>
            <ul className="space-y-4">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/actualites/${o.slug}`} className="group block">
                    <span className="font-semibold text-ink group-hover:underline group-hover:decoration-coral group-hover:underline-offset-4">
                      {o.title}
                    </span>
                    <span className="block text-sm text-ink/60">{formatDate(o.date)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
