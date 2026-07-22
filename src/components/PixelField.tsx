/**
 * Floating pixel squares — the logo's dissolve motif as ambient hero motion.
 * Deterministic positions (no Math.random) so SSR and client markup match.
 */
const PIXELS: { top: string; left: string; size: number; color: string; delay: number; dur: number }[] = [
  { top: "12%", left: "6%", size: 8, color: "#2f6bf0", delay: 0, dur: 6 },
  { top: "24%", left: "13%", size: 5, color: "#f97316", delay: 1.2, dur: 7 },
  { top: "38%", left: "4%", size: 6, color: "#8b5cf6", delay: 2.1, dur: 5.5 },
  { top: "55%", left: "10%", size: 9, color: "#2f6bf0", delay: 0.6, dur: 8 },
  { top: "70%", left: "5%", size: 5, color: "#f97316", delay: 1.8, dur: 6.5 },
  { top: "18%", left: "88%", size: 7, color: "#8b5cf6", delay: 0.9, dur: 7.5 },
  { top: "34%", left: "94%", size: 5, color: "#2f6bf0", delay: 2.4, dur: 6 },
  { top: "52%", left: "90%", size: 8, color: "#f97316", delay: 0.3, dur: 7 },
  { top: "68%", left: "95%", size: 5, color: "#2f6bf0", delay: 1.5, dur: 5.8 },
  { top: "80%", left: "87%", size: 6, color: "#8b5cf6", delay: 2.7, dur: 6.8 },
  { top: "8%", left: "38%", size: 4, color: "#2f6bf0", delay: 1.1, dur: 7.2 },
  { top: "6%", left: "64%", size: 5, color: "#f97316", delay: 2.0, dur: 6.2 },
];

export function PixelField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {PIXELS.map((p, i) => (
        <span
          key={i}
          className="pixel rounded-[2px]"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}
    </div>
  );
}
