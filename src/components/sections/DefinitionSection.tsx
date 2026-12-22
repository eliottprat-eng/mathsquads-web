import { stats } from "@/lib/stats";

// Server component : bloc de réponse autonome placé dans le premier tiers de la
// page, formulé pour être extractible tel quel par les moteurs de recherche IA.
// Le texte reste intégral ; la fiche « en bref » à droite le rend lisible d'un coup d'œil.
const facts = [
  { term: "Niveaux", value: "Collège, lycée, prépa (CPGE) et post-bac" },
  { term: "Format", value: "Visio partout en France, présentiel à Lyon, Lille, Paris et Colombes" },
  { term: "Tarifs", value: "De 20 € à 35 € de l'heure, sans abonnement" },
  { term: "1ère heure", value: "Offerte, satisfait ou remboursé" },
  { term: "Profs", value: `${stats.profsCount} profs, ${stats.coursDonnesTexte}+ cours donnés` },
];

export default function DefinitionSection() {
  return (
    <section aria-label="Qu'est-ce que MathSquads" className="relative pt-24 pb-4 lg:pt-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-start">
        <div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.05] tracking-[-0.035em] text-ink mb-6">
            Qu&apos;est-ce que MathSquads ?
          </h2>
          <p className="text-ink/75 leading-relaxed mb-4">
            MathSquads est un service français de cours particuliers de mathématiques,
            fondé par Eliott Prat et Marin Delzoppo, étudiants à emlyon business school.
            Les cours sont assurés exclusivement par des profs issus des grandes écoles
            d&apos;ingénieurs et de commerce françaises (Mines Saint-Étienne, emlyon, ESCP, EDHEC),
            en visioconférence partout en France ou en présentiel à Lyon, Lille, Paris et Colombes.
          </p>
          <p className="text-ink/75 leading-relaxed">
            Les tarifs vont de 20€ à 35€ de l&apos;heure selon le niveau (collège, lycée,
            CPGE et post-bac) et le format, sans abonnement ni frais cachés. La première
            heure est offerte et chaque élève bénéficie d&apos;un suivi entre les séances,
            avec la garantie satisfait ou remboursé. Plus de {stats.coursDonnesTexte} cours ont été
            donnés depuis le lancement.
          </p>
        </div>

        <dl className="card p-6 sm:p-7 divide-y divide-ink/10">
          {facts.map((f) => (
            <div key={f.term} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 first:pt-0 last:pb-0">
              <dt className="text-sm font-semibold text-coral-deep">{f.term}</dt>
              <dd className="text-sm text-ink leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
