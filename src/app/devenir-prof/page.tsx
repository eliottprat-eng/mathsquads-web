import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import HandUnderline from "@/components/ui/HandUnderline";
import AvatarStack from "@/components/ui/AvatarStack";
import ProfMosaic from "@/components/profs/ProfMosaic";
import { profsByName } from "@/lib/featured-profs";
import StepsSection from "@/components/sections/StepsSection";
import TeacherApplicationForm from "@/components/forms/TeacherApplicationForm";
import { stats } from "@/lib/stats";

const benefits = [
  {
    title: "Une rémunération attractive",
    text: "Des tarifs compétitifs, payés rapidement, en toute transparence.",
  },
  {
    title: "Tes horaires, ton rythme",
    text: "Tu choisis tes créneaux selon tes disponibilités. Aucun engagement minimum.",
  },
  {
    title: "Une équipe exigeante",
    text: "Des profs issus des grandes écoles d'ingénieurs et de commerce, qui partagent leurs méthodes.",
  },
  {
    title: "Un impact réel",
    text: "Tu vois tes élèves progresser et changer leur rapport aux maths.",
  },
];

const requirements = [
  "Être issu d'une grande école ou d'un parcours d'excellence (école d'ingénieurs ou de commerce, ENS…)",
  "Avoir un excellent niveau en mathématiques (Bac+2 minimum)",
  "Aimer transmettre et expliquer simplement",
  "Être disponible au minimum 4 h par semaine",
  "Être à l'aise avec les outils de cours en ligne (visio, tableau partagé)",
];

const process = [
  { title: "Candidature", text: "Tu remplis le formulaire de cette page." },
  { title: "Entretien", text: "Un appel de 10 à 15 minutes avec l'équipe." },
  { title: "Cours test", text: "Un cours fictif pour valider ta pédagogie." },
  { title: "Bienvenue", text: "Tu rejoins l'équipe et reçois tes premiers élèves." },
];

export default function DevenirProfPage() {
  return (
    <>
      <PageHero
        eyebrow="Rejoindre l'équipe"
        title={
          <>
            Deviens prof chez <HandUnderline after=".">MathSquads</HandUnderline>
          </>
        }
        lead={
          <p>
            Tu sors d&apos;une grande école et tu aimes expliquer les maths ? Rejoins une équipe de{" "}
            {stats.profsCount} profs qui a déjà donné plus de {stats.coursDonnesTexte} cours.
          </p>
        }
        aside={
          <ProfMosaic
            profs={profsByName("Adrien Praino", "Oscar Loisel", "Andy Ta", "Achille Glorieux")}
            note="ton équipe ?"
          />
        }
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <a href="#candidature" className="btn-primary text-base group self-start">
            Envoyer ma candidature
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <div className="flex items-center gap-3">
            <AvatarStack size={38} />
            <span className="font-hand text-2xl text-coral-dark rotate-[-3deg]">et pourquoi pas toi ?</span>
          </div>
        </div>
      </PageHero>

      {/* Avantages */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="section-tag mb-4">Pourquoi nous rejoindre</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight">
              Enseigner, sans les contraintes.
            </h2>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b) => (
              <li key={b.title} className="border-t-2 border-ink/10 pt-5">
                <h3 className="font-display font-bold text-lg text-ink mb-2">{b.title}</h3>
                <p className="text-ink/70 leading-relaxed">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Profil + candidature */}
      <section id="candidature" className="py-20 bg-cream-soft scroll-mt-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div className="lg:sticky lg:top-28">
            <p className="section-tag mb-4">Profil recherché</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink leading-tight mb-6">
              On recrute peu, et bien.
            </h2>
            <p className="text-ink/75 leading-relaxed mb-8">
              On ne recrute pas en masse : on choisit des profs qui allient un vrai niveau en maths et une
              vraie pédagogie.
            </p>
            <ul className="flex flex-col gap-3">
              {requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-ink/80">
                  <Check size={16} className="text-sage mt-1 flex-shrink-0" aria-hidden="true" />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <TeacherApplicationForm />
        </div>
      </section>

      <StepsSection eyebrow="Recrutement" title="Quatre étapes pour nous rejoindre." steps={process} bg="bg-cream" showCta={false} />
    </>
  );
}
