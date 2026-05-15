import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export function MusicToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      onClick={onToggle}
      className="glass-gold fixed top-4 left-4 z-50 rounded-full p-3 hover:shadow-glow transition-shadow"
      aria-label={playing ? "Pause music" : "Play music"}
    >
      {playing ? <Volume2 className="h-4 w-4 text-primary" /> : <VolumeX className="h-4 w-4 text-muted-foreground" />}
    </motion.button>
  );
}
