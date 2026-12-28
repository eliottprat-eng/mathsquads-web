// Piège à robots : champ invisible pour un humain, que les robots remplissent.
// Rempli = la demande n'est pas envoyée et le message d'erreur s'affiche (avec
// mail et téléphone). Le champ est vidé au passage : un humain piégé par la
// saisie automatique de son téléphone passe en appuyant une 2e fois. Le nom ne
// doit ressembler à aucun champ connu des navigateurs (site, société, adresse).
const NOM = "zz_controle";

export const estUnRobot = (form: HTMLFormElement) => {
  const champ = form.elements.namedItem(NOM) as HTMLInputElement | null;
  if (!champ?.value) return false;
  champ.value = "";
  return true;
};

export default function ChampPiege() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Ne pas remplir
        <input type="text" name={NOM} tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
      </label>
    </div>
  );
}
