import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { translations, WEDDING_DATE, type Lang } from "@/lib/i18n";
import { Particles } from "./Particles";
import countdownBg from "@/assets/countdown-bg.jpg";

function calc() {
  const diff = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { v: time.days, l: t.days },
    { v: time.hours, l: t.hours },
    { v: time.minutes, l: t.minutes },
    { v: time.seconds, l: t.seconds },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 px-6">
      <img src={countdownBg} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" width={1920} height={1280} />
      <div className="absolute inset-0 bg-background/70" />
      <Particles count={20} color="gold" />

      <div className="relative z-10 max-w-5xl w-full text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 1 }}
          className={`${lang === "ar" ? "font-arabic" : "font-display italic"} text-3xl md:text-5xl text-gradient-gold mb-4`}
        >
          {t.countdown}
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mx-auto mb-16 h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.l}
              initial={{ opacity: 0, y: 40, rotateX: -30 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="glass-gold rounded-2xl p-6 md:p-8 hover:shadow-glow transition-shadow"
            >
              <div className="font-display text-5xl md:text-7xl text-gradient-gold tabular-nums">
                {String(it.v).padStart(2, "0")}
              </div>
              <div className={`mt-3 text-xs md:text-sm uppercase tracking-[0.3em] text-foreground/70 ${lang === "ar" ? "font-arabic" : ""}`}>
                {it.l}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
