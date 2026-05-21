import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Send, Loader2 } from "lucide-react";
import { translations, type Lang } from "@/lib/i18n";
import { db, ref, push, onValue, query, orderByChild, limitToLast } from "@/lib/firebase";
import guestbookBg from "@/assets/guestbook-bg.jpg";

type Msg = { id: string; name: string; message: string; at: number };
const DB_PATH = "wedding-guestbook";

export function Guestbook({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [list, setList] = useState<Msg[]>([]);
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  // Listen to Firebase Realtime Database for live updates
  useEffect(() => {
    const messagesRef = query(
      ref(db, DB_PATH),
      orderByChild("at"),
      limitToLast(100)
    );

    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const messages: Msg[] = Object.entries(data).map(
          ([key, value]: [string, any]) => ({
            id: key,
            name: value.name,
            message: value.message,
            at: value.at,
          })
        );
        // Sort newest first
        messages.sort((a, b) => b.at - a.at);
        setList(messages);
      } else {
        setList([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firebase read error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!name.trim() || !msg.trim() || sending) return;

      setSending(true);
      try {
        await push(ref(db, DB_PATH), {
          name: name.trim(),
          message: msg.trim(),
          at: Date.now(),
        });
        setName("");
        setMsg("");
        // Heart burst animation
        const burst = Array.from({ length: 8 }, (_, i) => ({
          id: Date.now() + i,
          x: Math.random() * 100,
        }));
        setHearts((h) => [...h, ...burst]);
        setTimeout(
          () =>
            setHearts((h) =>
              h.filter((x) => !burst.find((b) => b.id === x.id))
            ),
          2500
        );
      } catch (err) {
        console.error("Firebase write error:", err);
      } finally {
        setSending(false);
      }
    },
    [name, msg, sending]
  );

  return (
    <section className="relative min-h-screen overflow-hidden py-24 px-6">
      <img src={guestbookBg} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" width={1920} height={1280} />
      <div className="absolute inset-0 bg-background/85" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ y: "60vh", opacity: 1, scale: 0.5 }}
              animate={{ y: "-20vh", opacity: 0, scale: 1.4, x: (Math.random() - 0.5) * 200 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.4, ease: "easeOut" }}
              className="absolute"
              style={{ left: `${h.x}%` }}
            >
              <Heart className="h-6 w-6 fill-rose text-rose" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <h2 className={`${lang === "ar" ? "font-arabic" : "font-display italic"} text-3xl md:text-5xl text-gradient-gold mb-4`}>
            {t.guestbookTitle}
          </h2>
          <p className={`${lang === "ar" ? "font-arabic" : ""} text-foreground/70`}>{t.guestbookSub}</p>
          <div className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="glass-gold rounded-2xl p-6 md:p-8 space-y-4"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.yourName}
            className={`${lang === "ar" ? "font-arabic text-right" : ""} w-full bg-transparent border-b border-primary/30 px-2 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:shadow-[0_4px_20px_-10px_var(--primary)] transition-all`}
            maxLength={50}
          />
          <textarea
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder={t.yourMessage}
            rows={3}
            className={`${lang === "ar" ? "font-arabic text-right" : ""} w-full bg-transparent border-b border-primary/30 px-2 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:shadow-[0_4px_20px_-10px_var(--primary)] transition-all resize-none`}
            maxLength={300}
          />
          <button
            type="submit"
            disabled={sending}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium tracking-wide text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-glow disabled:opacity-60 disabled:pointer-events-none"
            style={{ background: "var(--gradient-gold)" }}
          >
            {sending ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> {lang === "ar" ? "جاري الإرسال..." : "Sending..."}</>
            ) : (
              <>{t.send} <Send className="h-4 w-4" /></>
            )}
          </button>
        </motion.form>

        <div className="mt-10 space-y-4">
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : list.length === 0 ? (
            <p className={`${lang === "ar" ? "font-arabic" : ""} text-center text-muted-foreground italic`}>{t.noMessages}</p>
          ) : null}
          <AnimatePresence>
            {list.map((m) => (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="glass rounded-xl p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="h-3 w-3 fill-primary text-primary" />
                  <p className="font-display text-gradient-gold">{m.name}</p>
                </div>
                <p className={`${lang === "ar" ? "font-arabic text-right" : ""} text-foreground/85 leading-relaxed`}>{m.message}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16 font-script text-3xl text-gradient-gold"
        >
          With Love ♡
        </motion.p>
      </div>
    </section>
  );
}
