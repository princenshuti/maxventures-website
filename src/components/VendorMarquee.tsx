import type { Locale } from "@/lib/i18n";
import { vendors } from "@/content/site";

export function VendorMarquee({ locale }: { locale: Locale }) {
  const row = (ariaHidden: boolean) => (
    <ul
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center gap-4 pr-4"
    >
      {vendors.map((vendor) => (
        <li
          key={vendor.name}
          className="flex min-w-44 flex-col items-center rounded-xl border border-edge bg-panel px-6 py-4"
        >
          <span className="font-(family-name:--font-display) font-semibold whitespace-nowrap text-bright">
            {vendor.name}
          </span>
          <span className="mt-0.5 text-xs whitespace-nowrap text-dim">{vendor.field[locale]}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" role="list" aria-label="Technology vendors">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
