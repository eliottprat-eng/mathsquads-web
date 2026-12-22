import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { PriceTable } from "@/components/city/CityPage";
import ProfMosaic from "@/components/profs/ProfMosaic";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import HandUnderline from "@/components/ui/HandUnderline";
import PageHero from "@/components/ui/PageHero";
import { profsByName } from "@/lib/featured-profs";
import { pricesForLevel, type LevelPageData } from "@/lib/level-pages";
import { breadcrumbSchema, courseSchema, faqSchema, webPageSchema } from "@/lib/structured-data";

/** « Cours de maths en Première » en milieu de phrase : seule l'initiale change. */
const inline = (name: string) => name[0].toLowerCase() + name.slice(1);

const priceFrom = (data: LevelPageData) => Math.min(...pricesForLevel(data.priceLevel).map((p) => p.price));

const cityLinks = [
  { href: "/cours-maths-lyon", label: "Lyon" },
  { href: "/cours-maths-lille", label: "Lille" },
  { href: "/cours-maths-paris", label: "Paris" },
  { href: "/cours-maths-colombes", label: "Colombes et Hauts-de-Seine" },
];

export function LevelJsonLd({ data }: { data: LevelPageData }) {
  return (
    <JsonLd
      data={[
        courseSchema({
          name: `Cours particuliers : ${inline(data.name)}`,
          description: data.metaDescription,
          url: data.path,
          priceFrom: priceFrom(data),
        }),
        webPageSchema({
          url: data.path,
          name: data.title,
          datePublished: data.datePublished,
          dateModified: data.dateModified,
        }),
        faqSchema(data.faqs),
        breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: data.name, url: data.path },
        ]),
      ]}
    />
  );
}

/** Corps de page : sections en questions, tarifs, villes, sources, puis FAQ. */
export function LevelContent({ data }: { data: LevelPageData }) {
  return (
    <>
      <div className="relative py-16 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_300px] gap-12 items-start">
          <article className="flex flex-col gap-12 text-ink/75 leading-relaxed max-w-3xl">
            {data.sections.map((s) => (
              <section key={s.title}>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-4">{s.title}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mb-4 last:mb-0">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="flex flex-col gap-3">
                    {s.bullets.map((b) => (
                      <li key={b.label} className="flex gap-3">
                        <Check size={18} className="text-sage flex-shrink-0 mt-1" aria-hidden="true" />
                        <span>
                          <strong className="text-ink">{b.label}</strong> : {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.link && (
                  <Link href={s.link.href} className="mt-4 inline-block text-coral-deep hover:underline">
                    {s.link.label}
                  </Link>
                )}
              </section>
            ))}

            <section>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-4">{data.priceTitle}</h2>
              <p className="mb-6">
                Vous payez à la séance, sans abonnement ni frais d&apos;inscription. La première heure est offerte :
                si elle ne vous convient pas, vous ne payez rien.
              </p>
              <PriceTable title="Prix de l'heure" tiers={pricesForLevel(data.priceLevel)} />
              <p className="mt-4">
                Pour les cours à domicile, voyez la page de votre ville :{" "}
                {cityLinks.map((c, i) => (
                  <span key={c.href}>
                    {i > 0 && ", "}
                    <Link href={c.href} className="text-coral-deep hover:underline">
                      {c.label}
                    </Link>
                  </span>
                ))}
                .
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-lg text-ink mb-3">Sources</h2>
              <ul className="flex flex-col gap-2 text-sm">
                {data.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener" className="text-coral-deep hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-ink/60">
                Mis à jour le <time dateTime={data.dateModified}>{data.dateModifiedDisplay}</time>
              </p>
            </section>
          </article>

          <aside className="lg:sticky lg:top-28 card p-6">
            <p className="font-hand text-2xl text-coral-dark leading-none mb-2">en bref</p>
            <p className="font-display font-bold text-xl text-ink mb-4">{data.name}</p>
            <ul className="flex flex-col gap-2 text-sm text-ink/80 mb-6">
              {[`Dès ${priceFrom(data)}\u00a0€/h, sans abonnement`, "1ère heure offerte", ...data.keyPoints].map((k) => (
                <li key={k} className="flex gap-2">
                  <Check size={16} className="text-sage mt-0.5 flex-shrink-0" aria-hidden="true" />
                  {k}
                </li>
              ))}
            </ul>
            <Link href="/tarifs#booking" className="btn-primary w-full text-sm group">
              Réserver ma 1ère heure
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </aside>
        </div>
      </div>

      <FAQSection faqs={data.faqs} title={`Questions fréquentes\u00a0: ${inline(data.name)}.`} bg="bg-cream-soft" />
    </>
  );
}

export default function LevelPage({ data }: { data: LevelPageData }) {
  return (
    <>
      <LevelJsonLd data={data} />
      <PageHero
        eyebrow={data.name}
        title={
          <>
            {data.heroTitle} <HandUnderline after=".">{data.heroHighlight}</HandUnderline>
          </>
        }
        lead={<p>{data.heroText}</p>}
        aside={<ProfMosaic profs={profsByName(...data.profNames)} note="ils sont passés par là" />}
      >
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <Link href="/tarifs#booking" className="btn-primary text-base group">
            Réserver ma 1ère heure gratuite
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/profs" className="btn-secondary text-base">
            Voir les profs
          </Link>
        </div>
      </PageHero>
      <LevelContent data={data} />
      <CTASection />
    </>
  );
}
