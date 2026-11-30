import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

// Les trois étapes reprennent ce que promettent déjà la FAQ et la page tarifs
// (réponse sous 24 h, prof choisi selon le niveau, suivi, changement de prof).
const steps = [
  {
    title: "Tu réserves ta 1ère heure",
    text: "Un formulaire de deux minutes ou un appel. On te répond sous 24 h, et cette première séance est offerte.",
  },
  {
    title: "On te trouve le bon prof",
    text: "Selon ton niveau, tes objectifs et ta ville : collège, lycée ou prépa, en visio ou en présentiel.",
  },
  {
    title: "Tu progresses, on suit",
    text: "Suivi entre les séances et bilans réguliers. Si le courant ne passe pas, on te propose un autre prof.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="comment-ca-marche" className="relative py-24 bg-cream-soft">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="max-w-2xl mb-14">
          <p className="section-tag mb-4">Comment ça marche</p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight">
            Trois étapes, et tu es en cours.
          </h2>
        </ScrollReveal>

        <div className="relative">
          {/* Fil pointillé entre les étapes (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-9 left-[8%] right-[8%] border-t-2 border-dashed border-ink/15"
          />
          <ol className="relative grid md:grid-cols-3 gap-10 md:gap-8">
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

        <ScrollReveal className="mt-14 flex flex-col sm:flex-row sm:items-center gap-4">
          <Link href="/tarifs#booking" className="btn-primary group self-start">
            Réserver ma 1ère heure gratuite
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <span className="font-hand text-2xl text-ink/70 rotate-[-2deg]">sans engagement, promis</span>
        </ScrollReveal>
      </div>
    </section>
  );
}
