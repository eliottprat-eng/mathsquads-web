import { Plus } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeFaqs, type Faq } from "@/lib/faqs";
import { site } from "@/lib/site";

// Accordéon natif <details> : les réponses sont dans le HTML dès le premier
// rendu. L'ancienne version (AnimatePresence) ne montait la réponse qu'au clic,
// donc Google et les moteurs IA ne voyaient que les questions.
export default function FAQSection({
  faqs = homeFaqs,
  title = "Questions fréquentes.",
  bg = "bg-cream",
  large = false,
}: {
  faqs?: Faq[];
  title?: string;
  bg?: string;
  /** Largeur des sections de l'accueil (les autres pages sont plus étroites). */
  large?: boolean;
}) {
  return (
    <section id="faq" className={`relative py-24 ${bg}`}>
      <div className={`${large ? "max-w-7xl" : "max-w-6xl"} mx-auto px-5 sm:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16`}>
        <div className="lg:sticky lg:top-28 self-start">
          <SectionLabel label="FAQ" />
          <h2
            className={`font-display font-bold text-3xl text-ink leading-tight mb-5 ${
              title.length > 30 ? "sm:text-4xl" : "sm:text-5xl"
            }`}
          >
            {title}
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Une autre question ? Appelle-nous au{" "}
            <a
              href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`}
              className="whitespace-nowrap font-semibold text-ink underline underline-offset-4 decoration-coral/40 hover:decoration-coral"
            >
              {site.phoneDisplay}
            </a>
            , on répond sous 24 h.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl border border-ink/10 bg-white open:border-coral/30 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="font-semibold text-ink leading-snug">{faq.q}</span>
                <Plus
                  size={18}
                  aria-hidden="true"
                  className="flex-shrink-0 text-ink/60 transition-transform duration-200 group-open:rotate-45 group-open:text-coral"
                />
              </summary>
              <p className="px-5 pb-5 -mt-1 text-ink/70 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
