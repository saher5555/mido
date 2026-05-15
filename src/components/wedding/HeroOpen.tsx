import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hand } from "lucide-react";
import { Particles } from "./Particles";
import { translations, type Lang } from "@/lib/i18n";
import heroPoster from "@/assets/hero-bg.jpg";

export function HeroOpen({ lang, onOpen, onTap }: { lang: Lang; onOpen: () => void; onTap?: () => void }) {
  const t = translations[lang];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [tapped, setTapped] = useState(false);

  const handleTap = () => {
    if (tapped) return;
    setTapped(true);
    onTap?.();
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
      const finish = () => onOpen();
      v.addEventListener("ended", finish, { once: true });
      // safety: also advance after 8s if video is long/short
      setTimeout(finish, 8000);
    } else {
      onOpen();
    }
  };

  return (
    <motion.section
      exit={{ clipPath: "circle(0% at 50% 50%)", opacity: 1 }}
      initial={{ clipPath: "circle(150% at 50% 50%)" }}
      animate={{ clipPath: "circle(150% at 50% 50%)" }}
      transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={handleTap}
    >
      <video
        ref={videoRef}
        src="/hero.mp4"
        poster={heroPoster}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <AnimatePresence>
        {!tapped && (
          <motion.div
            key="overlay"
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
            <div className="absolute inset-0 bg-background/60" />
            <Particles count={40} color="gold" />

            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <div className="text-center px-6">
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
                    <div className="absolute -inset-2 rounded-full border border-primary/40" />
                    <div className="absolute inset-0 rounded-full border-2 border-primary/80" style={{ boxShadow: "0 0 40px oklch(0.82 0.14 80 / 0.4), inset 0 0 20px oklch(0.82 0.14 80 / 0.15)" }} />
                    <div className="relative rounded-full px-12 py-5 shimmer-text font-display text-lg tracking-[0.35em] uppercase">
                      {t.tap}
                    </div>
                  </div>
                  <Hand className="h-8 w-8 text-primary animate-hand" strokeWidth={1.5} />
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
