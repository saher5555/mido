import { motion } from "framer-motion";
import { Hand } from "lucide-react";
import { Particles } from "./Particles";
import { translations, type Lang } from "@/lib/i18n";
import heroBg from "@/assets/hero-bg.jpg";

export function HeroOpen({ lang, onOpen }: { lang: Lang; onOpen: () => void }) {
  const t = translations[lang];
  return (
    <motion.section
      exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={onOpen}
    >
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover scale-110"
        style={{ animation: "subtle-zoom 20s ease-in-out infinite alternate" }}
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
      <div className="absolute inset-0 bg-background/60" />
      <Particles count={40} color="gold" />

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="font-script text-4xl md:text-5xl text-gradient-gold mb-6"
        >
          ♡
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className={`${lang === "ar" ? "font-arabic" : "font-display"} text-xl md:text-3xl text-foreground/90 mb-12 tracking-wide max-w-2xl mx-auto leading-relaxed`}
        >
          {t.received}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="relative">
            <div className="pulse-glow absolute inset-0 rounded-full" />
            <div className="glass-gold relative rounded-full px-10 py-5 shimmer-text font-display text-lg tracking-widest uppercase">
              {t.tap}
            </div>
          </div>
          <Hand className="h-8 w-8 text-primary animate-hand" strokeWidth={1.5} />
        </motion.div>
      </div>

      <style>{`@keyframes subtle-zoom{from{transform:scale(1.1)}to{transform:scale(1.2)}}`}</style>
    </motion.section>
  );
}
