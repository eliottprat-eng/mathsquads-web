"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ArrowRight } from "lucide-react";
import AvatarStack from "@/components/ui/AvatarStack";
import { stats } from "@/lib/stats";

const socialProofItems = [
  `${stats.coursDonnesTexte}+ cours donnés`,
  `${stats.satisfactionMoyenne} % satisfaits`,
  `${stats.profsCount} profs des grandes écoles`,
];

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative rounded-3xl overflow-hidden bg-coral-dark">
            <div className="relative z-10 text-center py-16 px-8">
              {/* Visages + chiffres (lib/stats) */}
              <div className="flex flex-col items-center gap-3 mb-8">
                <AvatarStack size={44} ring="ring-coral-dark" />
                <p className="text-white/90 text-sm font-medium">{socialProofItems.join(" · ")}</p>
              </div>

              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
                Commence maintenant.
                <br />
                <span className="text-white/85">La 1ère heure est gratuite.</span>
              </h2>
              <p className="text-white text-lg mb-10 max-w-lg mx-auto">
                Si ton premier cours ne te convient pas, tu ne paies rien et tu n&apos;as aucune obligation de continuer.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-5">
                <Link
                  href="/tarifs#booking"
                  className="group flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg text-coral-dark bg-white hover:bg-white/95 transition-all duration-300 shadow-card"
                >
                  Réserver ma 1ère heure gratuite
                  <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/profs"
                  className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white border border-white/50 hover:bg-white/15 transition-all duration-300"
                >
                  Découvrir nos profs
                </Link>
              </div>

              <p className="text-white text-xs font-medium">
                Gratuit · Sans engagement · Réponse sous 24h
              </p>
              <p className="text-white text-sm font-medium mt-3">
                Vous préférez en parler de vive voix ?{" "}
                <a href="tel:0783535772" className="text-white font-bold underline underline-offset-4 hover:text-white/85">
                  07 83 53 57 72
                </a>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
