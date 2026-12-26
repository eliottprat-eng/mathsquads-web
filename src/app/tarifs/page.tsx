import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HandUnderline from "@/components/ui/HandUnderline";
import AvatarStack from "@/components/ui/AvatarStack";
import PricingCard from "@/components/pricing/PricingCard";
import BookingForm from "@/components/pricing/BookingForm";
import { pricing, pricingByPlace } from "@/lib/pricing";
import { site } from "@/lib/site";

const guarantees = [
  "1ère heure offerte",
  "Satisfait ou remboursé",
  "Sans abonnement, annulation libre",
  "Réponse sous 24 h",
];

const nextSteps = [
  "Tu remplis le formulaire (2 minutes).",
  "On te rappelle sous 24 h pour comprendre ton besoin.",
  "On te propose le prof adapté et ta 1ère heure, offerte.",
];

const lycee = (place: Parameters<typeof pricingByPlace>[0]) =>
  pricingByPlace(place).tiers.find((t) => t.level === "Lycée")!.price;

// Prix du marché relevés le 26/12/2026 sur la page « Quel tarif pour des cours particuliers
// de maths » de Cours Legendre (lycée, à domicile). À revérifier à chaque rentrée.
const HEURES = 30;
const comparaison = [
  { qui: "MathSquads en visio", heure: lycee("Partout en France") },
  { qui: "MathSquads à domicile, Lyon et Lille", heure: lycee("Lyon & Lille") },
  { qui: "MathSquads à domicile, Paris", heure: lycee("Paris") },
  { qui: "Grand organisme national à domicile, après crédit d'impôt", heure: 35.5 },
];
const euros = (n: number) =>
  `${n.toLocaleString("fr-FR", { minimumFractionDigits: n % 1 ? 2 : 0 })}\u00a0€`;

const linkCls = "underline underline-offset-4 decoration-ink/25 hover:decoration-coral";

export default function TarifsPage() {
  return (
    <>
      <PageHero
        eyebrow="Tarifs"
        title={
          <>
            Tarifs des cours particuliers de maths, <HandUnderline after=".">à l&apos;heure</HandUnderline>
          </>
        }
        lead={
          <p>
            Un cours particulier de maths coûte de 20 à 35&nbsp;€ l&apos;heure chez MathSquads, selon ton niveau et
            le lieu, et dès 20&nbsp;€ en visio. La première heure est offerte, sans abonnement ni frais cachés.
          </p>
        }
      >
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-8">
          <a href="#booking" className="btn-primary text-base group self-start">
            Réserver ma 1ère heure gratuite
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
          {guarantees.map((g) => (
            <li key={g} className="flex items-center gap-2 text-ink/80">
              <Check size={16} className="text-sage flex-shrink-0" aria-hidden="true" />
              {g}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Grille */}
      <section className="pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 className="sr-only">Grille tarifaire</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3">
            {pricing.map((formula) => (
              <PricingCard key={formula.place} formula={formula} />
            ))}
          </div>

          <div className="mt-10 grid md:grid-cols-[1fr_auto] gap-6 items-start">
            <div className="max-w-2xl">
              <h3 className="font-display font-bold text-lg text-ink mb-2">Pourquoi la visio coûte moins cher ?</h3>
              <p className="text-ink/70 leading-relaxed">
                En visio, le prof n&apos;a pas de trajet et les créneaux sont plus souples : on te répercute
                directement cette économie. Le cours reste le même, avec tableau blanc partagé et supports
                numériques.
              </p>
            </div>
            <nav aria-label="Tarifs par ville" className="flex flex-wrap md:flex-col gap-x-5 gap-y-1.5 text-sm text-ink/70">
              <span className="font-semibold text-ink">Le détail par ville :</span>
              <Link href="/cours-maths-en-ligne-lyon" className={linkCls}>Cours de maths à Lyon</Link>
              <Link href="/cours-maths-paris" className={linkCls}>Cours de maths à Paris</Link>
              <Link href="/cours-maths-lille" className={linkCls}>Cours de maths à Lille</Link>
            </nav>
          </div>
        </div>
      </section>

      {/* Prix du marché */}
      <section className="pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12 items-start">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink leading-tight mb-4">
              Combien coûte un cours de maths ailleurs ?
            </h2>
            <p className="text-ink/70 leading-relaxed mb-4">
              Pour un lycéen à domicile, un prof indépendant demande en général de 28 à 48&nbsp;€ l&apos;heure. Un
              grand organisme national affiche 71&nbsp;€, soit 35,50&nbsp;€ après crédit d&apos;impôt. Nos cours
              n&apos;ouvrent pas droit au crédit d&apos;impôt : le prix affiché est celui que tu paies.
            </p>
            <p className="text-ink/70 leading-relaxed">
              Pour aller plus loin :{" "}
              <Link href="/actualites/combien-coute-cours-particulier-maths-2027" className={linkCls}>
                combien coûte un cours particulier de maths
              </Link>
              .
            </p>
          </div>
          <div className="rounded-3xl bg-white border border-ink/10 px-5 sm:px-7 py-5">
            <table className="w-full text-left text-ink">
              <caption className="text-left text-sm text-ink/70 pb-3">
                Exemple pour un élève de lycée, {HEURES} heures dans l&apos;année
              </caption>
              <thead>
                <tr className="text-sm text-ink/70 border-b border-ink/10">
                  <th scope="col" className="py-2 pr-3 font-medium">Cours</th>
                  <th scope="col" className="py-2 px-2 font-medium text-right">L&apos;heure</th>
                  <th scope="col" className="py-2 pl-2 font-medium text-right">L&apos;année</th>
                </tr>
              </thead>
              <tbody>
                {comparaison.map((c) => (
                  <tr key={c.qui} className="border-b border-ink/10 last:border-0">
                    <th scope="row" className="py-3 pr-3 font-normal leading-snug">{c.qui}</th>
                    <td className="py-3 px-2 text-right whitespace-nowrap">{euros(c.heure)}</td>
                    <td className="py-3 pl-2 text-right whitespace-nowrap font-semibold">{euros(c.heure * HEURES)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm text-ink/70 pt-3">Prix du marché relevés en décembre 2026.</p>
          </div>
        </div>
      </section>

      {/* Réservation */}
      <section id="booking" className="py-20 scroll-mt-20 bg-cream-soft">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <div className="lg:sticky lg:top-28">
            <p className="section-tag mb-4">Réservation</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight mb-6">
              Réserve ta 1ère heure.
            </h2>
            <ol className="space-y-4 mb-8">
              {nextSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-ink/10 flex items-center justify-center font-hand font-bold text-2xl text-coral leading-none">
                    {i + 1}
                  </span>
                  <span className="text-ink/80 pt-2">{step}</span>
                </li>
              ))}
            </ol>
            <div className="flex items-center gap-4">
              <AvatarStack size={38} ring="ring-cream-soft" />
              <p className="text-sm text-ink/70">
                Tu préfères parler à quelqu&apos;un ?
                <br />
                <a
                  href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`}
                  className="font-semibold text-ink underline underline-offset-4 decoration-coral/40"
                >
                  {site.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <BookingForm />
        </div>
      </section>
    </>
  );
}
