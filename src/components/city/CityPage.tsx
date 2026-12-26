import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import ProfCard from "@/components/profs/ProfCard";
import ProfMosaic from "@/components/profs/ProfMosaic";
import PageHero from "@/components/ui/PageHero";
import HandUnderline from "@/components/ui/HandUnderline";
import { cities } from "@/lib/profs";
import type { CityPageData, PriceTier } from "@/lib/city-pages";
import { breadcrumbSchema, courseSchema, faqSchema, webPageSchema } from "@/lib/structured-data";

const levelLinks = [
  { href: "/college-lycee", label: "collège" },
  { href: "/cours-maths-seconde", label: "Seconde" },
  { href: "/cours-maths-premiere", label: "Première" },
  { href: "/cours-maths-terminale", label: "Terminale" },
  { href: "/cpge-postbac", label: "prépa et post-bac" },
];

export function PriceTable({ title, tiers }: { title: string; tiers: PriceTier[] }) {
  return (
    <div className="card p-6">
      <h3 className="font-display font-bold text-lg text-ink mb-3">{title}</h3>
      <dl className="divide-y divide-ink/10">
        {tiers.map((tier) => (
          <div key={tier.level} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-ink/75">{tier.level}</dt>
            <dd className="font-display font-bold text-lg text-ink">{tier.price}&nbsp;€/h</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function CityPage({ data }: { data: CityPageData }) {
  const profs = cities.find((c) => c.label === data.profsKey)?.profs ?? [];
  const priceFrom = Math.min(...data.onsiteTiers.map((t) => t.price), ...data.onlineTiers.map((t) => t.price));

  return (
    <>
      <JsonLd
        data={[
          courseSchema({
            name: `${data.heroTitle} ${data.heroHighlight}`,
            description: data.metaDescription,
            url: data.path,
            priceFrom,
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
            { name: `Cours de maths à ${data.city}`, url: data.path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={`Cours de maths à ${data.city}`}
        title={
          <>
            {data.heroTitle} <HandUnderline after=".">{data.heroHighlight}</HandUnderline>
          </>
        }
        lead={<p>{data.heroText}</p>}
        aside={profs.length > 0 ? <ProfMosaic profs={profs} note={`tes profs à ${data.city}`} /> : undefined}
      >
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-6">
          <Link href="/tarifs#booking" className="btn-primary text-base group">
            Réserver ma 1ère heure gratuite
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/profs" className="btn-secondary text-base">
            Découvrir nos profs {data.profsAdjective}
          </Link>
        </div>
        <p className="text-sm text-ink/60">
          Mis à jour le <time dateTime={data.dateModified}>{data.dateModifiedDisplay}</time>
        </p>
      </PageHero>

      {/* ── Contenu ── */}
      <div className="relative py-16 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_300px] gap-12 items-start">
        <article className="flex flex-col gap-12 text-ink/75 leading-relaxed max-w-3xl">
          {data.sections.slice(0, 1).map((s) => (
            <Section key={s.title} {...s} />
          ))}

          <section>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-4">
              Du collège à la prépa : tous les niveaux
            </h2>
            <p className="mb-4">{data.levelsIntro}</p>
            {data.levelGuides ? (
              <div className="flex flex-col gap-7">
                {data.levelGuides.map((g) => (
                  <div key={g.title}>
                    <h3 className="font-display font-bold text-xl text-ink mb-2">{g.title}</h3>
                    <p>{g.text}</p>
                    {g.more?.map((t) => (
                      <p key={t} className="mt-3">
                        {t}
                      </p>
                    ))}
                    {g.link && (
                      <Link href={g.link.href} className="mt-2 inline-block text-coral-deep hover:underline">
                        {g.link.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            ) : (
            <ul className="flex flex-col gap-3">
              {data.levels.map((level) => (
                <li key={level.label} className="flex gap-3">
                  <Check size={18} className="text-sage flex-shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    <strong className="text-ink">{level.label}</strong> : {level.text}
                  </span>
                </li>
              ))}
            </ul>
            )}
            <p className="mt-6">
              Le détail par classe :{" "}
              {levelLinks.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && ", "}
                  <Link href={l.href} className="text-coral-deep hover:underline">
                    {l.label}
                  </Link>
                </span>
              ))}
              .
            </p>
          </section>

          {data.sections.slice(1, -1).map((s) => (
            <Section key={s.title} {...s} />
          ))}

          <section>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-4">
              {data.sections[data.sections.length - 1].title}
            </h2>
            {data.sections[data.sections.length - 1].paragraphs.map((p) => (
              <p key={p} className="mb-6">
                {p}
              </p>
            ))}
            <div className="grid gap-4 sm:grid-cols-2">
              <PriceTable title={`En présentiel à ${data.city}`} tiers={data.onsiteTiers} />
              <PriceTable title="En visio, partout en France" tiers={data.onlineTiers} />
            </div>
            <p className="mt-4">
              Le détail complet est sur la page{" "}
              <Link href="/tarifs" className="text-coral-deep hover:underline">
                tarifs des cours particuliers de maths
              </Link>
              .
            </p>
          </section>
        </article>

        <aside className="lg:sticky lg:top-28 card p-6">
          <p className="font-hand text-2xl text-coral-dark leading-none mb-2">en bref</p>
          <p className="font-display font-bold text-xl text-ink mb-4">Cours de maths à {data.city}</p>
          <ul className="flex flex-col gap-2 text-sm text-ink/80 mb-6">
            <li className="flex gap-2"><Check size={16} className="text-sage mt-0.5 flex-shrink-0" aria-hidden="true" />Dès {priceFrom}&nbsp;€/h, sans abonnement</li>
            <li className="flex gap-2"><Check size={16} className="text-sage mt-0.5 flex-shrink-0" aria-hidden="true" />1ère heure offerte</li>
            <li className="flex gap-2"><Check size={16} className="text-sage mt-0.5 flex-shrink-0" aria-hidden="true" />Présentiel à {data.city} ou visio</li>
            <li className="flex gap-2"><Check size={16} className="text-sage mt-0.5 flex-shrink-0" aria-hidden="true" />Du collège à la prépa</li>
          </ul>
          <Link href="/tarifs#booking" className="btn-primary w-full text-sm group">
            Réserver ma 1ère heure
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </aside>
        </div>
      </div>

      {/* ── Profs ── */}
      {profs.length > 0 && (
        <section className="relative py-20 bg-cream-soft">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <p className="section-tag mb-4">Nos profs</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight mb-10">
              Vos profs de maths à {data.city}.
            </h2>
            <div className="grid gap-6 lg:grid-cols-2">
              {profs.map((prof) => (
                <ProfCard key={prof.name} {...prof} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FAQSection faqs={data.faqs} title={`${data.faqHeading}.`} />

      <CTASection />
    </>
  );
}

function Section({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <section>
      <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-4">{title}</h2>
      {paragraphs.map((p) => (
        <p key={p} className="mb-4 last:mb-0">
          {p}
        </p>
      ))}
    </section>
  );
}
