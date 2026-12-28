"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, User, Mail, Phone, GraduationCap, MapPin, Video, AlertCircle, Paperclip } from "lucide-react";
import { track } from "@vercel/analytics";
import ChampPiege, { estUnRobot } from "@/components/forms/ChampPiege";
import { sendBookingRequest, CONTACT_EMAIL, type BookingRequest } from "@/services/booking";

const initialData: BookingRequest = {
  prenom: "",
  telephone: "",
  email: "",
  niveau: "",
  ville: "",
  format: "",
  objectifs: "",
};

const niveaux = ["Collège", "Lycée", "Prépa (CPGE)", "Post-bac", "Autre"];
const formats = ["Visio (partout en France)", "Présentiel", "Peu importe"];

interface Props {
  /** Préremplit le formulaire ; ce que l'élève saisit a toujours priorité. */
  defaults?: Partial<BookingRequest>;
  /** Résultat du diagnostic, ajouté aux objectifs dans la demande envoyée. */
  pieceJointe?: { label: string; texte: string };
  /** Vouvoiement, quand c'est un parent qui remplit. */
  vous?: boolean;
  /** « aujourd'hui », « demain » : remplace « sous 24h ». */
  delai?: string;
  /** Moment du contrôle, signalé dans l'objet du mail. */
  urgence?: string;
}

export default function BookingForm({ defaults, pieceJointe, vous = false, delai = "sous 24h", urgence }: Props) {
  const t = (tu: string, vousTexte: string) => (vous ? vousTexte : tu);
  const [saisie, setSaisie] = useState<Partial<BookingRequest>>({});
  const form: BookingRequest = { ...initialData, ...defaults, ...saisie };
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const demande = { ...form, objectifs: [form.objectifs, pieceJointe?.texte].filter(Boolean).join(" | ") };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setSaisie((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (estUnRobot(e.currentTarget)) return setError(true);
    setLoading(true);
    setError(false);
    try {
      await sendBookingRequest(demande, urgence);
      // Conversion : demande réellement transmise (confirmée par le service d'envoi).
      track("reservation", { niveau: form.niveau, format: form.format, ville: form.ville, diagnostic: !!pieceJointe });
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full bg-ink/[0.03] border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/55 focus:outline-none focus:border-coral/50 focus:bg-white transition-all duration-200 text-sm";
  const labelCls = "block text-sm font-semibold text-ink/80 mb-1.5";

  // Filet de sécurité : si les deux canaux d'envoi tombent, l'élève envoie sa demande
  // déjà rédigée depuis sa propre messagerie. Aucun lead perdu.
  const mailtoFallback = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Demande de cours : ${form.prenom}`
  )}&body=${encodeURIComponent(
    `Prénom : ${form.prenom}\nTéléphone : ${form.telephone}\nEmail : ${form.email}\nNiveau : ${form.niveau}\nVille : ${form.ville}\nFormat : ${form.format}\nObjectifs : ${demande.objectifs || "Non précisé"}`
  )}`;

  return (
    <div className="relative card overflow-hidden">
      <div className="p-6 sm:p-9">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-20 h-20 rounded-full bg-sage/15 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle size={36} className="text-sage" />
              </motion.div>
              <h3 className="font-display font-bold text-2xl text-ink mb-3">
                Demande envoyée !
              </h3>
              <p className="text-ink/70 max-w-sm mx-auto">
                {t("On te rappelle", "On vous rappelle")} {delai} pour organiser {t("ton", "le")} premier cours gratuit
                avec le prof le plus adapté{t(" à ton niveau", "")}.
              </p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={handleSubmit} initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ChampPiege />
              <h3 className="font-display font-bold text-2xl text-ink mb-2">
                {t("Réserver ma 1ère heure gratuite", "Réserver la 1ère heure gratuite")}
              </h3>
              <p className="text-ink/70 text-sm mb-8">
                30 secondes à remplir. {t("On te rappelle", "On vous rappelle")} {delai}, sans engagement.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="prenom" className={labelCls}>
                    <span className="flex items-center gap-1.5"><User size={12} />Prénom</span>
                  </label>
                  <input id="prenom" type="text" name="prenom" value={form.prenom} onChange={handleChange}
                    placeholder="Thomas" required className={inputCls} />
                </div>
                <div>
                  <label htmlFor="telephone" className={labelCls}>
                    <span className="flex items-center gap-1.5"><Phone size={12} />Téléphone</span>
                  </label>
                  <input id="telephone" type="tel" name="telephone" value={form.telephone} onChange={handleChange}
                    placeholder="06 12 34 56 78" required className={inputCls} />
                </div>
                <div>
                  <label htmlFor="email" className={labelCls}>
                    <span className="flex items-center gap-1.5"><Mail size={12} />Email</span>
                  </label>
                  <input id="email" type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="thomas@exemple.fr" required className={inputCls} />
                </div>
                <div>
                  <label htmlFor="niveau" className={labelCls}>
                    <span className="flex items-center gap-1.5"><GraduationCap size={12} />Niveau de l&apos;élève</span>
                  </label>
                  <select id="niveau" name="niveau" value={form.niveau} onChange={handleChange} required className={inputCls}>
                    <option value="">Sélectionner un niveau</option>
                    {niveaux.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ville" className={labelCls}>
                    <span className="flex items-center gap-1.5"><MapPin size={12} />Ville de l&apos;élève</span>
                  </label>
                  <input id="ville" type="text" name="ville" value={form.ville} onChange={handleChange}
                    placeholder="Lyon, Paris, Lille..." required className={inputCls} />
                </div>
                <div>
                  <label htmlFor="format" className={labelCls}>
                    <span className="flex items-center gap-1.5"><Video size={12} />Format du cours</span>
                  </label>
                  <select id="format" name="format" value={form.format} onChange={handleChange} required className={inputCls}>
                    <option value="">Visio ou présentiel ?</option>
                    {formats.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="objectifs" className={labelCls}>
                  Objectifs <span className="text-ink/70">(facultatif)</span>
                </label>
                <textarea id="objectifs" name="objectifs" value={form.objectifs} onChange={handleChange}
                  placeholder="Ex : revoir les dérivées avant le bac, préparer les concours..."
                  rows={2} className={`${inputCls} resize-none`} />
              </div>

              {pieceJointe && (
                <p className="mb-6 flex items-center gap-2.5 rounded-xl bg-sage-50 px-4 py-3 text-sm font-semibold text-ink">
                  <Paperclip size={16} className="flex-shrink-0 text-sage" aria-hidden="true" />
                  {pieceJointe.label}
                </p>
              )}

              {error && (
                <div className="flex items-start gap-2.5 mb-6 p-4 rounded-xl bg-coral/10 border border-coral/25 text-sm text-ink/75">
                  <AlertCircle size={17} className="text-coral flex-shrink-0 mt-0.5" />
                  <span>
                    L&apos;envoi a échoué. {t("Réessaie", "Réessayez")}, ou{" "}
                    <a href={mailtoFallback} className="font-semibold text-coral-dark underline underline-offset-2">
                      {t("envoie-nous ta demande par mail", "envoyez-nous votre demande par mail")}
                    </a>{" "}
                    (elle est déjà pré-remplie), ou {t("appelle", "appelez")} le{" "}
                    <a href="tel:0783535772" className="font-semibold text-coral-dark">07 83 53 57 72</a>.
                  </span>
                </div>
              )}

              <motion.button type="submit" disabled={loading} className="w-full btn-primary text-base" whileTap={{ scale: 0.98 }}>
                {loading ? (
                  <>
                    <motion.div
                      className="w-5 h-5 flex-shrink-0 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                    Envoi en cours, {t("garde", "gardez")} la page ouverte
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    {t("Réserver ma 1ère heure gratuite", "Réserver la 1ère heure gratuite")}
                  </>
                )}
              </motion.button>

              <p className="text-center text-xs text-ink/70 mt-4">
                Gratuit · Sans engagement · {t("Tu préfères", "Vous préférez")} parler à quelqu&apos;un ?{" "}
                <a href="tel:0783535772" className="text-coral-dark font-medium">07 83 53 57 72</a>
              </p>
              <p className="text-center text-xs text-ink/70 mt-2">
                En envoyant ce formulaire, {t("tu acceptes", "vous acceptez")} nos{" "}
                <a href="/cgu" className="underline underline-offset-2 hover:text-ink/70">CGU</a> et notre{" "}
                <a href="/confidentialite" className="underline underline-offset-2 hover:text-ink/70">politique de confidentialité</a>.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
