// Piège à robots : champ invisible pour un humain, que les robots remplissent.
// Rempli = la demande n'est pas envoyée et le message d'erreur s'affiche (avec
// mail et téléphone), donc un humain piégé par erreur n'est jamais perdu.
const NOM = "site_web";

export const estUnRobot = (form: HTMLFormElement) => Boolean(new FormData(form).get(NOM));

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
