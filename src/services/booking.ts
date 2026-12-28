// Envoi des demandes du site (réservation élève et candidature prof) vers la
// boîte mail MathSquads via FormSubmit (https://formsubmit.co), sans backend
// ni clé API.
//
// Pièges vérifiés en conditions réelles, à ne pas réintroduire :
//
// 1. FormSubmit répond HTTP 200 même quand l'envoi échoue. Le seul signal
//    fiable est le champ "success" du corps JSON. Tester uniquement res.ok
//    affiche un faux « Demande envoyée ! » et perd la demande en silence.
//
// 2. L'appel doit partir du NAVIGATEUR du visiteur. Relayé par une route
//    serveur, il part d'une IP Vercel que FormSubmit rejette en 403.
//
// 3. Resend a été écarté : il exige un MX sur un sous-domaine, or le DNS de
//    mathsquads.com est chez Wix, qui ne gère les MX que sur le domaine
//    racine. Y revenir supposerait de migrer le DNS (Cloudflare/Vercel).
//
// 4. FormSubmit se fige par vagues de 30 s environ (mesuré le 28/12/2026 :
//    3 appels sur 9 sans réponse en 15 s, 3 autres en 14 s). D'où l'attente
//    longue et les nouveaux essais. Un essai abandonné peut quand même être
//    arrivé : le CRM signale les doublons et la bienvenue ne part qu'une fois.

export const CONTACT_EMAIL = "lamathsquad@gmail.com";

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const TIMEOUT_MS = 30_000;
const ESSAIS = 3;
const PAUSE_MS = 2_000;

export interface BookingRequest {
  prenom: string;
  telephone: string;
  email: string;
  niveau: string;
  ville: string;
  format: string;
  objectifs: string;
}

export interface TeacherApplication {
  prenom: string;
  nom: string;
  email: string;
  ecole: string;
  niveaux: string;
  motivation: string;
}

async function sendContact(subject: string, fields: Record<string, string>, replyTo: string): Promise<void> {
  for (let essai = 1; ; essai++) {
    try {
      return await envoyer(subject, fields, replyTo);
    } catch (e) {
      if (essai === ESSAIS) throw e;
      await new Promise((r) => setTimeout(r, PAUSE_MS));
    }
  }
}

async function envoyer(subject: string, fields: Record<string, string>, replyTo: string): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        _subject: subject.slice(0, 200),
        _template: "table",
        _captcha: "false",
        // Répondre au mail reçu répond directement à l'élève.
        _replyto: replyTo,
        // Borne la taille : un texte géant ne sature ni la boîte mail ni le CRM.
        ...Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, v.slice(0, 3000)])),
      }),
    });

    const data = (await res.json().catch(() => null)) as
      | { success?: string; message?: string }
      | null;

    if (!res.ok || String(data?.success) !== "true") {
      throw new Error(data?.message ?? `FormSubmit a répondu ${res.status}.`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

/** `urgence` : moment du contrôle (« demain matin »), ajouté à l'objet du mail. */
export function sendBookingRequest(data: BookingRequest, urgence?: string): Promise<void> {
  return sendContact(
    `Nouvelle demande de cours : ${data.prenom} (${data.niveau}, ${data.ville}, ${data.format})${urgence ? `, URGENT contrôle ${urgence}` : ""}`,
    {
      Prénom: data.prenom,
      Téléphone: data.telephone,
      Email: data.email,
      Niveau: data.niveau,
      Ville: data.ville,
      Format: data.format,
      Objectifs: data.objectifs || "Non précisé",
    },
    data.email
  );
}

export function sendTeacherApplication(data: TeacherApplication): Promise<void> {
  return sendContact(
    `Candidature prof : ${data.prenom} ${data.nom} (${data.ecole})`,
    {
      Prénom: data.prenom,
      Nom: data.nom,
      Email: data.email,
      École: data.ecole,
      "Niveaux enseignés": data.niveaux,
      Motivation: data.motivation || "Non précisé",
    },
    data.email
  );
}
