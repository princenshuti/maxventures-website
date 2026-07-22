export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const text = dark ? "#0f1b33" : "#f8fafc";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="12" fill={dark ? "#0f1b33" : "rgba(248,250,252,0.08)"} />
        <path
          d="M14 46V20l10 14 8-14 8 14 10-14v26"
          fill="none"
          stroke={dark ? "#f8fafc" : "#f8fafc"}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="46" r="4" fill="#d97706" />
      </svg>
      <span
        className="font-(family-name:--font-display) text-lg font-semibold tracking-tight"
        style={{ color: text }}
      >
        Maxventures
      </span>
    </span>
  );
}
