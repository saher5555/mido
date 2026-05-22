import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { translations, type Lang } from "@/lib/i18n";
import locationBg from "@/assets/location-bg.jpg";

export function Location({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const mapsUrl = "https://www.google.com/maps/place/X58G%2B4J4+AMIRA+VALLEY،+فيلا+الأميرة+امام+فندق+كتاراكت،+طريق+سقارة+السياحي,+Al+Haraneyah,+Al+Haram,+Giza+Governorate+3381660%E2%80%AD/@29.9652675,31.176573,18z/data=!4m6!3m5!1s0x1458490010c13f27:0x2206e48adb6b3b30!8m2!3d29.9652675!4d31.176573!16s%2Fg%2F11yjx4x4hy?force=pwa&source=mlapk&g_ep=Eg1tbF8yMDI2MDUxM18wIOC7DCoASAJQAA%3D%3D";
  const embed = "https://www.google.com/maps?q=Amira+Valley&output=embed";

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
            className="p-8 flex flex-col justify-center"//شيلت المربع اللي اميرة فالي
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
            className="glass-gold rounded-2xl overflow-hidden h-80 md:h-auto relative cursor-pointer group"
          >
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-10 flex items-center justify-center bg-black/0 hover:bg-black/20 transition-colors duration-300"
              aria-label={t.openMaps}
            >
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2">
                <ExternalLink className="h-4 w-4" /> {t.openMaps}
              </span>
            </a>
            <iframe
              src={embed}
              className="w-full h-full border-0 pointer-events-none"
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
