import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeroOpen } from "@/components/wedding/HeroOpen";
import { Invitation } from "@/components/wedding/Invitation";
import { Countdown } from "@/components/wedding/Countdown";
import { Location } from "@/components/wedding/Location";
import { Guestbook } from "@/components/wedding/Guestbook";
import { LangToggle } from "@/components/wedding/LangToggle";
import { MusicToggle } from "@/components/wedding/MusicToggle";
import type { Lang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const handleOpen = () => {
    setOpened(true);
  };

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().then(() => setMusicOn(true)).catch(() => {});
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (musicOn) { audioRef.current.pause(); setMusicOn(false); }
    else { audioRef.current.play().then(() => setMusicOn(true)).catch(() => {}); }
  };

  return (
    <main className="relative">
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
      />

      <LangToggle lang={lang} onChange={setLang} />
      {opened && <MusicToggle playing={musicOn} onToggle={toggleMusic} />}

      <AnimatePresence>
        {!opened && <HeroOpen key="hero" lang={lang} onOpen={handleOpen} onTap={startMusic} />}
      </AnimatePresence>

      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.4 }}
        >
          <Invitation lang={lang} />
          <Countdown lang={lang} />
          <Location lang={lang} />
          <Guestbook lang={lang} />
        </motion.div>
      )}
    </main>
  );
}
