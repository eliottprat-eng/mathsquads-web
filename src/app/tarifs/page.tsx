import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HandUnderline from "@/components/ui/HandUnderline";
import AvatarStack from "@/components/ui/AvatarStack";
import PricingCard from "@/components/pricing/PricingCard";
import BookingForm from "@/components/pricing/BookingForm";
import { pricing } from "@/lib/pricing";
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

const linkCls = "underline underline-offset-4 decoration-ink/25 hover:decoration-coral";

export default function TarifsPage() {
  return (
    <>
      <PageHero
        eyebrow="Tarifs"
        title={
          <>
            Des tarifs <HandUnderline after=",">clairs</HandUnderline> à l&apos;heure.
          </>
        }
        lead={
          <p>
            Pas d&apos;abonnement ni de frais cachés : tu paies à la séance et tu arrêtes quand tu veux.
            Dès 20&nbsp;€/h, et la première heure est offerte.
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
