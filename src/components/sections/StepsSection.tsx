import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export interface Step {
  title: string;
  text: string;
}

// Étapes numérotées à la main, reliées par un fil pointillé. Utilisé par
// « Comment ça marche » (accueil, profs) et par les méthodes des pages niveaux.
export default function StepsSection({
  id,
  eyebrow,
  title,
  steps,
  note,
  bg = "bg-cream-soft",
  showCta = true,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  steps: Step[];
  note?: string;
  bg?: string;
  showCta?: boolean;
}) {
  return (
    <section id={id} className={`relative py-24 ${bg}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl mb-14">
          <p className="section-tag mb-4">{eyebrow}</p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight">{title}</h2>
        </ScrollReveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-9 left-[8%] right-[8%] border-t-2 border-dashed border-ink/15"
          />
          <ol className={`relative grid gap-10 md:gap-8 ${steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <ScrollReveal delay={i * 0.12}>
                  <span className="relative z-10 flex items-center justify-center w-[4.5rem] h-[4.5rem] rounded-full bg-white border border-ink/10 shadow-soft font-hand font-bold text-5xl text-coral leading-none mb-6">
                    {i + 1}
                  </span>
                  <h3 className="font-display font-bold text-xl text-ink mb-2">{step.title}</h3>
                  <p className="text-ink/70 leading-relaxed">{step.text}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>

        {showCta && (
          <ScrollReveal className="mt-14 flex flex-col sm:flex-row sm:items-center gap-4">
            <Link href="/tarifs#booking" className="btn-primary group self-start">
              Réserver ma 1ère heure gratuite
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            {note && <span className="font-hand text-2xl text-ink/70 rotate-[-2deg]">{note}</span>}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
