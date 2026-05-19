import { motion, type Variants } from "framer-motion";
import { Particles } from "./Particles";
import { translations, type Lang } from "@/lib/i18n";
import inviteBg from "@/assets/invite-bg.jpg";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Invitation({ lang }: { lang: Lang }) {
  const t = translations[lang];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 px-6">
      <img
        src={inviteBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        width={1920}
        height={1280}
      />

      <div className="absolute inset-0 bg-background/75" />
      <Particles count={25} color="gold" />

      <div className="relative z-10 max-w-3xl text-center">

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={0}
          className="mx-auto mb-10 h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent"
        />

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={1}
          className={`${
            lang === "ar"
              ? "font-amiri font-bold text-3xl md:text-5xl leading-[2.2]"
              : "font-display italic text-3xl md:text-5xl"
          } text-gradient-gold mb-12`}
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          {t.blessing}
        </motion.p>

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={2}
          className={`${
            lang === "ar"
              ? "font-arabic text-xl md:text-2xl leading-loose"
              : "font-display text-lg md:text-xl italic"
          } text-foreground/85 mb-6 max-w-2xl mx-auto`}
        >
          {t.invitation}
        </motion.p>

        {/* Names */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={3}
          className="flex items-center justify-center gap-6 md:gap-12 mb-14 overflow-visible"
        >
          {/* Left Name */}
          <div className="text-center overflow-visible">
            <p className="font-aldhabi text-8xl md:text-5xl text-gradient-gold mb-3 leading-[1.4] pt-2 pb-2 relative top-4">
  محمد
</p>
            <p className="font-display text-3xl md:text-2xl shimmer-text">
              Mohamed
            </p>
          </div>

          {/* Ampersand */}
          <div className="font-aldhabi text-7xl md:text-7xl text-gradient-gold select-none leading-[1] tracking-wide relative -top-5">
 &amp;
</div>

          {/* Right Name */}
          <div className="text-center overflow-visible">
            <p className="font-aldhabi text-8xl md:text-5xl text-gradient-gold mb-3 leading-[1.4] pt-2 pb-2">
              تقي
            </p>
            <p className="font-display text-3xl md:text-2xl shimmer-text">
              Toka
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={4}
          className="mx-auto mb-5 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />

        {/* Date + Time */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={5}
          className="flex items-center justify-center gap-14 md:gap-28"
        >
          {/* Left */}
          <div className="flex flex-col items-center gap-3 md:gap-4">
            <div className="w-12 md:w-20 h-px bg-primary/60" />

            <p className="text-2xl md:text-4xl uppercase tracking-[0.3em] text-muted-foreground">
              {lang === "ar" ? "الخميس" : "Thu"}
            </p>

            <div className="w-12 md:w-20 h-px bg-primary/60" />
          </div>

          {/* Center */}
          <div className="flex flex-col items-center">
            <p className="text-3xl md:text-2xl tracking-[0.4em] text-muted-foreground mb-1 uppercase">
              {lang === "ar" ? "يونيو" : "June"}
            </p>

            <p className="font-display text-7xl md:text-9xl text-gradient-gold leading-none">
              11
            </p>

            <p className="text-base md:text-lg tracking-[0.4em] text-muted-foreground mt-4">
              2026
            </p>
          </div>

          {/* Right */}
          <div className="flex flex-col items-center gap-3 md:gap-4">
            <div className="w-12 md:w-20 h-px bg-primary/60" />

            <p className="text-2xl md:text-4xl uppercase tracking-[0.3em] text-muted-foreground">
              {lang === "ar" ? "7:00 م" : "7:00 PM"}
            </p>

            <div className="w-12 md:w-20 h-px bg-primary/60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}