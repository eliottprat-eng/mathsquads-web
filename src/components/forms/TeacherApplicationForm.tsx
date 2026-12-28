"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Send, AlertCircle } from "lucide-react";
import ChampPiege, { estUnRobot } from "@/components/forms/ChampPiege";
import { sendTeacherApplication, CONTACT_EMAIL } from "@/services/booking";

// Formulaire de candidature prof (logique d'envoi inchangée, cf. services/booking).
export default function TeacherApplicationForm() {
  const [form, setForm] = useState({ prenom: "", nom: "", email: "", ecole: "", niveaux: "", motivation: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (estUnRobot(e.currentTarget)) return setError(true);
    setLoading(true);
    setError(false);
    try {
      await sendTeacherApplication(form);
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full bg-ink/[0.03] border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/55 focus:outline-none focus:border-coral/50 focus:bg-white transition-all duration-200 text-sm";

  return (
    <div className="card p-6 sm:p-8">
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-16 h-16 rounded-full bg-sage/15 flex items-center justify-center mx-auto mb-4"
          >
            <CheckCircle size={28} className="text-sage" />
          </motion.div>
          <h3 className="font-display font-bold text-xl text-ink mb-2">
            Candidature reçue !
          </h3>
          <p className="text-ink/70 text-sm">
            On étudie ta candidature et on revient vers toi sous 48h.
          </p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={handleSubmit} exit={{ opacity: 0 }}>
          <ChampPiege />
          <h3 className="font-display font-bold text-xl text-ink mb-2">
            Candidater
          </h3>
          <p className="text-ink/70 text-xs mb-6">On étudie chaque candidature avec attention.</p>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label htmlFor="cand-prenom" className="block text-sm font-semibold text-ink/80 mb-1.5">Prénom</label>
              <input id="cand-prenom" type="text" name="prenom" value={form.prenom} onChange={handleChange} required placeholder="Thomas" className={inputCls} />
            </div>
            <div>
              <label htmlFor="cand-nom" className="block text-sm font-semibold text-ink/80 mb-1.5">Nom</label>
              <input id="cand-nom" type="text" name="nom" value={form.nom} onChange={handleChange} required placeholder="Dupont" className={inputCls} />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="cand-email" className="block text-sm font-semibold text-ink/80 mb-1.5">Email</label>
            <input id="cand-email" type="email" name="email" value={form.email} onChange={handleChange} required placeholder="thomas@exemple.fr" className={inputCls} />
          </div>

          <div className="mb-3">
            <label htmlFor="cand-ecole" className="block text-sm font-semibold text-ink/80 mb-1.5">École / Parcours</label>
            <input id="cand-ecole" type="text" name="ecole" value={form.ecole} onChange={handleChange} required placeholder="emlyon, HEC, ENS..." className={inputCls} />
          </div>

          <div className="mb-3">
            <label htmlFor="cand-niveaux" className="block text-sm font-semibold text-ink/80 mb-1.5">Niveaux que tu peux enseigner</label>
            <input id="cand-niveaux" type="text" name="niveaux" value={form.niveaux} onChange={handleChange} required placeholder="Lycée, CPGE, Licence..." className={inputCls} />
          </div>

          <div className="mb-6">
            <label htmlFor="cand-motivation" className="block text-sm font-semibold text-ink/80 mb-1.5">Motivation</label>
            <textarea
              id="cand-motivation"
              name="motivation"
              value={form.motivation}
              onChange={handleChange}
              required
              rows={3}
              placeholder="Pourquoi veux-tu rejoindre MathSquads ?"
              className={`${inputCls} resize-none`}
            />
          </div>

          {error && (
            <div className="flex items-start gap-2.5 mb-4 p-3.5 rounded-xl bg-coral/10 border border-coral/25 text-xs text-ink/75">
              <AlertCircle size={15} className="text-coral flex-shrink-0 mt-0.5" />
              <span>
                L&apos;envoi a échoué. Réessaie, ou envoie ta candidature directement à{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-coral-dark">
                  {CONTACT_EMAIL}
                </a>
                .
              </span>
            </div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full btn-primary text-sm"
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <>
                <motion.div
                  className="w-4 h-4 flex-shrink-0 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
                Envoi en cours, garde la page ouverte
              </>
            ) : (
              <>
                <Send size={14} />
                Envoyer ma candidature
              </>
            )}
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
    </div>
  );
}
