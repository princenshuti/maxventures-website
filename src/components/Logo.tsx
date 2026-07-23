/**
 * Maxventures brand mark — the official gradient infinity whose LEFT loop
 * dissolves into pixels (recreated as SVG from the brand logo; blue → violet
 * → orange, pixel squares in blue with orange accents).
 */
const PIXELS: { x: number; y: number; s: number; c: string; o: number }[] = [
  // pixels tracing the dissolved outer arc of the left loop
  { x: 39, y: 15, s: 5.5, c: "#2f6bf0", o: 1 },
  { x: 33, y: 21, s: 4.5, c: "#f97316", o: 0.95 },
  { x: 30.5, y: 28, s: 5, c: "#2f6bf0", o: 0.9 },
  { x: 31, y: 36, s: 4, c: "#2f6bf0", o: 0.85 },
  { x: 34, y: 42.5, s: 5, c: "#2f6bf0", o: 0.9 },
  { x: 39.5, y: 47.5, s: 4, c: "#f97316", o: 0.85 },
  // drift pixels scattering away
  { x: 24, y: 12, s: 3.5, c: "#2f6bf0", o: 0.7 },
  { x: 18, y: 20, s: 4.5, c: "#2f6bf0", o: 0.6 },
  { x: 23, y: 28, s: 3, c: "#f97316", o: 0.7 },
  { x: 14, y: 33, s: 3.5, c: "#2f6bf0", o: 0.5 },
  { x: 20, y: 41, s: 4, c: "#2f6bf0", o: 0.6 },
  { x: 26, y: 49, s: 3, c: "#2f6bf0", o: 0.5 },
  { x: 30, y: 7, s: 3, c: "#2f6bf0", o: 0.5 },
  { x: 12, y: 15, s: 2.5, c: "#f97316", o: 0.45 },
];

export function Logo({
  withText = true,
  idSuffix = "h",
  className = "",
}: {
  withText?: boolean;
  idSuffix?: string;
  className?: string;
}) {
  const gid = `mv-grad-${idSuffix}`;
  const mid = `mv-mask-${idSuffix}`;
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="46" height="28" viewBox="0 0 104 64" aria-hidden="true" className="shrink-0">
        <defs>
          <linearGradient id={gid} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#2f6bf0" />
            <stop offset="52%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          {/* erase the outer-left arc so the pixels read as its dissolution */}
          <mask id={mid}>
            <rect width="104" height="64" fill="white" />
            <circle cx="26" cy="24" r="17" fill="black" />
            <circle cx="27" cy="42" r="13" fill="black" />
          </mask>
        </defs>
        <path
          d="M33 32 C33 17 59 17 65 32 C71 47 97 47 97 32 C97 17 71 17 65 32 C59 47 33 47 33 32 Z"
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          mask={`url(#${mid})`}
        />
        {PIXELS.map((p, i) => (
          <rect key={i} x={p.x} y={p.y} width={p.s} height={p.s} rx="1" fill={p.c} opacity={p.o} />
        ))}
      </svg>
      {withText && (
        <span className="text-grad font-(family-name:--font-display) text-lg font-bold tracking-tight">
          MAXVENTURES
        </span>
      )}
    </span>
  );
}
