"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/content/site";
import { engines, servicesByEngine } from "@/content/services";
import { Logo } from "./Logo";

export function Header({ locale }: { locale: Locale }) {
  const s = ui[locale];
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Close menus on navigation
  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close the services dropdown on outside click / Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const otherLocale: Locale = locale === "en" ? "fr" : "en";
  const switchedPath = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${otherLocale}`);

  const links = [
    { href: `/${locale}/delivery-model`, label: s.nav.deliveryModel },
    { href: `/${locale}/sectors`, label: s.nav.sectors },
    { href: `/${locale}/vendors`, label: s.nav.vendors },
    { href: `/${locale}/insights`, label: s.nav.insights },
    { href: `/${locale}/about`, label: s.nav.about },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-900/95 backdrop-blur supports-[backdrop-filter]:bg-ink-900/85">
      <div ref={navRef} className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link href={`/${locale}`} aria-label="Maxventures — home" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <div className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/8 hover:text-white"
            >
              {s.nav.services}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 mt-3 w-[720px] -translate-x-1/2 rounded-xl border border-line bg-white p-6 shadow-card-lg">
                <div className="grid grid-cols-3 gap-6">
                  {engines.map((engine) => (
                    <div key={engine}>
                      <p className="font-(family-name:--font-display) text-xs font-semibold tracking-wider text-navy-700 uppercase">
                        {s.engines[engine]}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {servicesByEngine(engine).map((svc) => (
                          <li key={svc.slug}>
                            <Link
                              href={`/${locale}/services/${svc.slug}`}
                              className="block rounded px-1.5 py-1 text-sm text-ink-800 transition-colors hover:bg-mist hover:text-ink-950"
                            >
                              {svc[locale].name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <Link
                    href={`/${locale}/services`}
                    className="text-sm font-semibold text-navy-700 transition-colors hover:text-ink-900"
                  >
                    {s.nav.allServices} →
                  </Link>
                  <a
                    href="https://shop.maxventures.rw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent-600 transition-colors hover:text-accent-700"
                  >
                    {s.nav.shop} ↗
                  </a>
                </div>
              </div>
            )}
          </div>

          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-white/8 hover:text-white ${
                pathname.startsWith(l.href) ? "text-white" : "text-white/85"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchedPath}
            hrefLang={otherLocale}
            aria-label={s.langSwitch}
            className="rounded-md border border-white/20 px-2.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-white/50 hover:text-white"
          >
            {s.langSwitchShort}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="hidden rounded-lg bg-accent-500 px-4 py-2 font-(family-name:--font-display) text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-100 md:inline-flex"
          >
            {s.nav.requestQuote}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-ink-900 px-6 pt-4 pb-8 lg:hidden" aria-label="Mobile">
          {engines.map((engine) => (
            <div key={engine} className="mb-5">
              <p className="font-(family-name:--font-display) text-xs font-semibold tracking-wider text-accent-500 uppercase">
                {s.engines[engine]}
              </p>
              <ul className="mt-2 space-y-1">
                {servicesByEngine(engine).map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/${locale}/services/${svc.slug}`}
                      className="block rounded px-1 py-1.5 text-sm text-white/85 hover:text-white"
                    >
                      {svc[locale].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="space-y-1 border-t border-white/10 pt-4">
            {links.concat([{ href: `/${locale}/contact`, label: s.nav.contact }]).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block rounded px-1 py-1.5 text-sm font-medium text-white/85 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <Link
            href={`/${locale}/contact`}
            className="mt-6 inline-flex rounded-lg bg-accent-500 px-5 py-2.5 font-(family-name:--font-display) text-sm font-semibold text-ink-950"
          >
            {s.nav.requestQuote}
          </Link>
        </nav>
      )}
    </header>
  );
}
