import { motion } from "framer-motion";
import type { Lang } from "@/lib/i18n";

export function LangToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      onClick={() => onChange(lang === "en" ? "ar" : "en")}
      className="glass-gold fixed top-4 right-4 z-50 rounded-full px-4 py-2 text-xs font-medium tracking-wider text-foreground hover:shadow-glow transition-shadow"
      aria-label="Switch language"
    >
      {lang === "en" ? "عربي" : "ENG"}
    </motion.button>
  );
}
