import type { Locale } from "@/lib/i18n";
import { vendors } from "@/content/site";

/** Logo wall chips are always white so the official vendor logos stay legible
 * in both themes. Files live in /public/vendors/<key>.svg. */
export function VendorMarquee({ locale }: { locale: Locale }) {
  const row = (ariaHidden: boolean) => (
    <ul aria-hidden={ariaHidden || undefined} className="flex shrink-0 items-stretch gap-4 pr-4">
      {vendors.map((vendor) => (
        <li
          key={vendor.name}
          className="flex min-w-44 flex-col items-center justify-center rounded-xl border border-edge bg-white px-6 py-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/vendors/${vendor.key}.svg`}
            alt={`${vendor.name} logo`}
            loading="lazy"
            width={130}
            height={28}
            className="h-7 w-auto max-w-[130px] object-contain"
          />
          <span className="mt-2 text-xs whitespace-nowrap text-slate-500">{vendor.field[locale]}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" role="group" aria-label="Technology vendors">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
