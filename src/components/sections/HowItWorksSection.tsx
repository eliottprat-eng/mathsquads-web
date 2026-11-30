import StepsSection from "./StepsSection";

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

export default function HowItWorksSection({ bg }: { bg?: string }) {
  return (
    <StepsSection
      id="comment-ca-marche"
      eyebrow="Comment ça marche"
      title="Trois étapes, et tu es en cours."
      steps={steps}
      note="sans engagement, promis"
      bg={bg}
    />
  );
}
