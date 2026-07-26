/**
 * Maxventures brand mark — the official gradient infinity whose left loop
 * dissolves into pixels. Uses the real logo artwork (transparent PNG cut from
 * the brand file) so the mark matches print/social exactly; the wordmark stays
 * HTML text so it remains crisp and theme-aware.
 */
export function Logo({
  withText = true,
  idSuffix: _idSuffix = "h",
  className = "",
}: {
  withText?: boolean;
  idSuffix?: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/mark.png"
        alt=""
        aria-hidden="true"
        width={394}
        height={168}
        className="h-7 w-auto shrink-0"
      />
      {withText && (
        <span className="text-grad font-(family-name:--font-display) text-lg font-bold tracking-tight">
          MAXVENTURES
        </span>
      )}
    </span>
  );
}
