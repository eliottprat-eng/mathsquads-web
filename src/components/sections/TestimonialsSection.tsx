"use client";

import { motion } from "framer-motion";
import { Star, Trophy, GraduationCap, TrendingUp, ShieldCheck } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { type Testimonial, type ResultIcon } from "@/lib/testimonials";
import { readableAccent } from "@/lib/palette";

const resultIcons: Record<ResultIcon, typeof Trophy> = {
  trophy: Trophy,
  graduation: GraduationCap,
  trending: TrendingUp,
  shield: ShieldCheck,
};

export function TestimonialCard({ t, delay }: { t: Testimonial; delay: number }) {
  const ResultIcon = resultIcons[t.resultIcon];
  const textColor = readableAccent(t.color);
  return (
    <ScrollReveal delay={delay}>
      <motion.div
        className="card p-6 h-full flex flex-col gap-4 relative overflow-hidden cursor-default"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
      >
        {/* Top row: stars + badge */}
        <div className="relative flex items-start justify-between gap-2">
          <div className="flex gap-0.5">
            {Array.from({ length: t.stars }).map((_, i) => (
              <Star key={i} size={13} className="text-gold fill-gold" />
            ))}
          </div>
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0"
            style={{
              background: `${t.color}14`,
              border: `1px solid ${t.color}25`,
              color: textColor,
            }}
          >
            <ResultIcon size={12} />
            {t.result}
          </div>
        </div>

        {/* Quote */}
        <blockquote className="relative text-sm text-ink/70 leading-relaxed flex-1">
          &ldquo;{t.quote}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="relative flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-base text-white flex-shrink-0"
            style={{ background: t.color }}
          >
            {t.avatar}
          </div>
          <div>
            <div className="font-display font-bold text-ink text-sm">{t.name}</div>
            <div className="text-xs text-ink/70">{t.grade}</div>
          </div>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}
