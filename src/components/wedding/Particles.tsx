import { useMemo } from "react";

export function Particles({ count = 30, color = "gold" }: { count?: number; color?: "gold" | "rose" | "white" }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 10,
        duration: Math.random() * 12 + 10,
        opacity: Math.random() * 0.5 + 0.3,
      })),
    [count]
  );
  const bg =
    color === "gold"
      ? "var(--gold-soft)"
      : color === "rose"
      ? "var(--rose)"
      : "white";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: bg,
            boxShadow: `0 0 ${p.size * 3}px ${bg}`,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
