import Link from "next/link";
import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { company, ui } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";

/**
 * Dark chrome: the footer stays dark in both themes, so colors here are
 * fixed light-on-dark values rather than theme tokens.
 */
export function Footer({ locale }: { locale: Locale }) {
  const s = ui[locale];
  const year = new Date().getFullYear();
  const footerServices = services.slice(0, 8);

  const socials = [
    { name: "Instagram", href: company.social.instagram, Icon: Instagram },
    { name: "Facebook", href: company.social.facebook, Icon: Facebook },
    { name: "LinkedIn", href: company.social.linkedin, Icon: Linkedin },
    { name: "WhatsApp", href: company.social.whatsapp, Icon: MessageCircle },
  ];

  return (
    <footer className="border-t border-white/10 bg-deep text-white/65">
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
              className="text-[#fdba74] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              shop.maxventures.rw
            </a>
          </p>
          <p className="mt-6 font-(family-name:--font-display) text-xs font-semibold tracking-wide text-white uppercase">
            {s.footer.followUs}
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Maxventures on ${name}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white/70 transition-colors hover:border-[#8fb0ff] hover:text-white"
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label={s.footer.company}>
          <h2 className="font-(family-name:--font-display) text-sm font-semibold tracking-wide text-white uppercase">
            {s.footer.company}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: `/${locale}/about`, label: s.nav.about },
              { href: `/${locale}/delivery-model`, label: s.nav.deliveryModel },
              { href: `/${locale}/sectors`, label: s.nav.sectors },
              { href: `/${locale}/sectors#case-studies`, label: s.nav.caseStudies },
              { href: `/${locale}/vendors`, label: s.nav.vendors },
              { href: `/${locale}/insights`, label: s.nav.insights },
              { href: `/${locale}/contact`, label: s.nav.contact },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={s.footer.services}>
          <h2 className="font-(family-name:--font-display) text-sm font-semibold tracking-wide text-white uppercase">
            {s.footer.services}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerServices.map((svc) => (
              <li key={svc.slug}>
                <Link
                  href={`/${locale}/services/${svc.slug}`}
                  className="transition-colors hover:text-white"
                >
                  {svc[locale].name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/${locale}/services`}
                className="font-medium text-[#8fb0ff] transition-colors hover:text-white"
              >
                {s.nav.allServices} →
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-(family-name:--font-display) text-sm font-semibold tracking-wide text-white uppercase">
            {s.footer.contact}
          </h2>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p>{company.address}</p>
            <p>
              {company.phones.map((p, i) => (
                <span key={p}>
                  {i > 0 && " / "}
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
                    {p}
                  </a>
                </span>
              ))}
            </p>
            <p>
              <a href={`mailto:${company.emails.info}`} className="inline-block py-1 transition-colors hover:text-white">
                {company.emails.info}
              </a>
              <br />
              <a href={`mailto:${company.emails.sales}`} className="inline-block py-1 transition-colors hover:text-white">
                {company.emails.sales}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name} · {s.footer.rights}
          </p>
          <Link href={`/${locale}/privacy`} className="transition-colors hover:text-white">
            {s.footer.legal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
