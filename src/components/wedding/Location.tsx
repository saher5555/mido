import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { translations, type Lang } from "@/lib/i18n";
import locationBg from "@/assets/location-bg.jpg";

export function Location({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Cairo+Egypt";
  const embed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27708.064!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa60b21beeb%3A0x79dfb296e8423bba!2sCairo!5e0!3m2!1sen!2seg!4v1700000000000";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 px-6">
      <img src={locationBg} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" width={1920} height={1280} />
      <div className="absolute inset-0 bg-background/80" />

      <div className="relative z-10 max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <h2 className={`${lang === "ar" ? "font-arabic" : "font-display italic"} text-3xl md:text-5xl text-gradient-gold mb-4`}>
            {t.location}
          </h2>
          <div className="mx-auto h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="glass-gold rounded-2xl p-8 flex flex-col justify-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }}
              className="mb-4"
            >
              <MapPin className="h-10 w-10 text-primary" strokeWidth={1.5} />
            </motion.div>
            <h3 className={`${lang === "ar" ? "font-arabic" : "font-display"} text-2xl md:text-3xl text-gradient-gold mb-3`}>
              {t.hallName}
            </h3>
            <p className={`${lang === "ar" ? "font-arabic" : ""} text-foreground/75 mb-6 leading-relaxed`}>
              {t.address}
            </p>
            <a
              href={mapsUrl} target="_blank" rel="noopener noreferrer"
              className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide text-foreground hover:shadow-glow transition-all hover:-translate-y-0.5 self-start"
            >
              {t.openMaps} <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="glass-gold rounded-2xl overflow-hidden h-80 md:h-auto"
          >
            <iframe
              src={embed}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Wedding location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
