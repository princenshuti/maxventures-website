/**
 * Maxventures brand mark — gradient infinity with pixel dissolve,
 * recreated as SVG from the official logo (blue → violet → orange).
 */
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
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="46" height="28" viewBox="0 0 104 64" aria-hidden="true" className="shrink-0">
        <defs>
          <linearGradient id={gid} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#2f6bf0" />
            <stop offset="52%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        {/* pixel dissolve */}
        <rect x="2" y="14" width="5" height="5" fill="#2f6bf0" opacity="0.85" />
        <rect x="10" y="6" width="4" height="4" fill="#f97316" opacity="0.9" />
        <rect x="12" y="24" width="6" height="6" fill="#2f6bf0" opacity="0.6" />
        <rect x="5" y="36" width="4" height="4" fill="#2f6bf0" opacity="0.7" />
        <rect x="14" y="44" width="5" height="5" fill="#f97316" opacity="0.8" />
        <rect x="22" y="52" width="4" height="4" fill="#2f6bf0" opacity="0.5" />
        <rect x="20" y="14" width="4" height="4" fill="#2f6bf0" opacity="0.45" />
        {/* infinity */}
        <path
          d="M33 32 C33 17 59 17 65 32 C71 47 97 47 97 32 C97 17 71 17 65 32 C59 47 33 47 33 32 Z"
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {withText && (
        <span className="text-grad font-(family-name:--font-display) text-lg font-bold tracking-tight">
          MAXVENTURES
        </span>
      )}
    </span>
  );
}
