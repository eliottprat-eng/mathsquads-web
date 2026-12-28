// Envoi des demandes du site (réservation élève et candidature prof) vers la
// boîte mail MathSquads, sans backend ni clé API. Deux canaux :
//   a. un script Google (doPost de « réponse auto mathsquads », compte
//      lamathsquad), qui envoie aussi la bienvenue à l'élève ;
//   b. en secours, FormSubmit (https://formsubmit.co).
// Un champ ajouté ici doit l'être aussi dans CHAMPS du script Google.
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
// 4. FormSubmit se fige par moments, parfois plus de 90 s (28/12/2026) : il ne
//    doit jamais redevenir le seul canal. Un essai abandonné peut quand même être
//    arrivé : le CRM signale les doublons et la bienvenue ne part qu'une fois.

export const CONTACT_EMAIL = "lamathsquad@gmail.com";

const GOOGLE_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbz-jdSceyzniMWneiWWSmGGVsMy5U-4LQeNkWn80RslSRCT6WW7i1FpVx82A7Y7Ycp22g/exec";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const TIMEOUT_MS = 30_000;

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

interface Envoi {
  type: "cours" | "prof";
  sujet: string;
  champs: Record<string, string>;
  urgence?: string;
}

async function sendContact({ type, sujet, champs, urgence }: Envoi): Promise<void> {
  // Borne la taille : un texte géant ne sature ni la boîte mail ni le CRM.
  const bornes = Object.fromEntries(Object.entries(champs).map(([k, v]) => [k, v.slice(0, 3000)]));

  // text/plain : Apps Script ne sait pas répondre à la requête OPTIONS que
  // le navigateur enverrait avant un application/json.
  const viaGoogle = () => poster(GOOGLE_ENDPOINT, "text/plain;charset=utf-8", { type, champs: bornes, urgence });
  const viaFormSubmit = () =>
    poster(FORMSUBMIT_ENDPOINT, "application/json", {
      _subject: sujet.slice(0, 200),
      _template: "table",
      _captcha: "false",
      // Répondre au mail reçu répond directement à l'élève.
      _replyto: champs.Email,
      ...bornes,
    });

  let erreur: unknown;
  for (const essai of [viaGoogle, viaFormSubmit, viaFormSubmit]) {
    try {
      return await essai();
    } catch (e) {
      erreur = e;
    }
  }
  throw erreur;
}

async function poster(url: string, contentType: string, corps: object): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": contentType, Accept: "application/json" },
      signal: controller.signal,
      body: JSON.stringify(corps),
    });
    const data = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;

    if (!res.ok || String(data?.success) !== "true") {
      throw new Error(data?.message ?? `${new URL(url).host} a répondu ${res.status}.`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

/** `urgence` : moment du contrôle (« demain matin »), ajouté à l'objet du mail. */
export function sendBookingRequest(data: BookingRequest, urgence?: string): Promise<void> {
  return sendContact({
    type: "cours",
    urgence,
    sujet: `Nouvelle demande de cours : ${data.prenom} (${data.niveau}, ${data.ville}, ${data.format})${urgence ? `, URGENT contrôle ${urgence}` : ""}`,
    champs: {
      Prénom: data.prenom,
      Téléphone: data.telephone,
      Email: data.email,
      Niveau: data.niveau,
      Ville: data.ville,
      Format: data.format,
      Objectifs: data.objectifs || "Non précisé",
    },
  });
}

export function sendTeacherApplication(data: TeacherApplication): Promise<void> {
  return sendContact({
    type: "prof",
    sujet: `Candidature prof : ${data.prenom} ${data.nom} (${data.ecole})`,
    champs: {
      Prénom: data.prenom,
      Nom: data.nom,
      Email: data.email,
      École: data.ecole,
      "Niveaux enseignés": data.niveaux,
      Motivation: data.motivation || "Non précisé",
    },
  });
}
