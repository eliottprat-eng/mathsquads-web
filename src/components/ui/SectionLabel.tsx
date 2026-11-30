// Sur-titre de section. Le numéro (« 01 », « 02 »…) n'est plus affiché : la
// numérotation des sections faisait gabarit générique. Le paramètre reste accepté
// pour ne pas casser les appels existants.
export function SectionLabel({
  label,
  dark = false,
}: {
  number?: string;
  label: string;
  dark?: boolean;
}) {
  return <p className={`section-tag mb-4 ${dark ? "section-tag-dark" : ""}`}>{label}</p>;
}
