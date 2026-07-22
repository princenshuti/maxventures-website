import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { company, ui } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const s = ui[locale];
  const year = new Date().getFullYear();
  const footerServices = services.slice(0, 8);

  return (
    <footer className="border-t border-edge bg-void text-dim">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={`/${locale}`} className="inline-block" aria-label="Maxventures — home">
            <Logo idSuffix="ftr" />
          </Link>
          <p className="text-grad mt-4 max-w-xs font-(family-name:--font-display) text-sm font-semibold">
            {s.footer.tagline}
          </p>
          <p className="mt-4 text-sm">
            <a
              href={company.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ember-300 underline-offset-4 transition-colors hover:text-bright hover:underline"
            >
              shop.maxventures.rw
            </a>
          </p>
        </div>

        <nav aria-label={s.footer.company}>
          <h2 className="font-(family-name:--font-display) text-sm font-semibold tracking-wide text-bright uppercase">
            {s.footer.company}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: `/${locale}/about`, label: s.nav.about },
              { href: `/${locale}/delivery-model`, label: s.nav.deliveryModel },
              { href: `/${locale}/sectors`, label: s.nav.sectors },
              { href: `/${locale}/vendors`, label: s.nav.vendors },
              { href: `/${locale}/insights`, label: s.nav.insights },
              { href: `/${locale}/contact`, label: s.nav.contact },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-bright">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={s.footer.services}>
          <h2 className="font-(family-name:--font-display) text-sm font-semibold tracking-wide text-bright uppercase">
            {s.footer.services}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerServices.map((svc) => (
              <li key={svc.slug}>
                <Link
                  href={`/${locale}/services/${svc.slug}`}
                  className="transition-colors hover:text-bright"
                >
                  {svc[locale].name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/${locale}/services`}
                className="font-medium text-brand-300 transition-colors hover:text-bright"
              >
                {s.nav.allServices} →
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-(family-name:--font-display) text-sm font-semibold tracking-wide text-bright uppercase">
            {s.footer.contact}
          </h2>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p>{company.address}</p>
            <p>
              {company.phones.map((p, i) => (
                <span key={p}>
                  {i > 0 && " / "}
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="transition-colors hover:text-bright">
                    {p}
                  </a>
                </span>
              ))}
            </p>
            <p>
              <a href={`mailto:${company.emails.info}`} className="transition-colors hover:text-bright">
                {company.emails.info}
              </a>
              <br />
              <a href={`mailto:${company.emails.sales}`} className="transition-colors hover:text-bright">
                {company.emails.sales}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-edge">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.legalName} · {s.footer.tin} {company.tin} · {s.footer.rights}
          </p>
          <Link href={`/${locale}/privacy`} className="transition-colors hover:text-bright">
            {s.footer.legal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
