import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { localizedPageUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { ui } from "@/content/site";
import { getService, services, servicesByEngine } from "@/content/services";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((svc) => ({ locale, slug: svc.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    locale,
    path: `/services/${slug}`,
    title: service[locale].metaTitle.replace(" | Maxventures", ""),
    description: service[locale].metaDescription,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const service = getService(slug);
  if (!service) notFound();

  const s = ui[locale];
  const copy = service[locale];
  const related = servicesByEngine(service.engine).filter((svc) => svc.slug !== service.slug);

  return (
    <>
      <section className="grid-texture bg-void">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="rise">
            <nav aria-label="Breadcrumb" className="text-sm text-dim">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={`/${locale}`} className="transition-colors hover:text-bright">
                    Maxventures
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/${locale}/services`} className="transition-colors hover:text-bright">
                    {s.servicePage.breadcrumbServices}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-bright">
                  {copy.name}
                </li>
              </ol>
            </nav>
          </div>
          <div className="rise-lcp rise-1">
            <div className="mt-8 flex items-start gap-5">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-ember-300 sm:flex">
                <ServiceIcon name={service.icon} className="h-7 w-7" />
              </span>
              <div>
                <p className="font-(family-name:--font-display) text-sm font-medium tracking-wider text-ember-300 uppercase">
                  {s.engines[service.engine]}
                </p>
                <h1 className="mt-2 max-w-3xl font-(family-name:--font-display) text-4xl font-semibold text-bright sm:text-5xl">
                  {copy.name}
                </h1>
              </div>
            </div>
          </div>
          <div className="rise-lcp rise-2">
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">{copy.heroLead}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-lg btn-grad px-6 py-3 font-(family-name:--font-display) font-semibold text-white transition-colors hover:brightness-110"
              >
                {s.nav.requestQuote}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {service.externalUrl && (
                <a
                  href={service.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 font-(family-name:--font-display) font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  {s.servicePage.visitShop}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-void">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Reveal>
              <h2 className="font-(family-name:--font-display) text-2xl font-semibold text-bright">
                {s.servicePage.deliverables}
              </h2>
            </Reveal>
            <StaggerGroup className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {copy.bullets.map((bullet) => (
                <StaggerItem key={bullet}>
                  <div className="flex h-full gap-3 rounded-lg border border-edge bg-panel p-4 shadow-card">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-bright">{bullet}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <Reveal delay={0.1}>
              <div className="mt-10 space-y-5">
                {copy.paragraphs.map((para) => (
                  <p key={para.slice(0, 32)} className="max-w-[70ch] leading-relaxed text-dim">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-2">
            <Reveal delay={0.15}>
              <div className="rounded-xl border border-edge bg-panel p-6 shadow-card">
                <h2 className="font-(family-name:--font-display) text-base font-semibold text-bright">
                  {s.servicePage.related}
                </h2>
                <ul className="mt-4 space-y-1">
                  {related.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/${locale}/services/${svc.slug}`}
                        className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-panel2"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-500/15 text-brand-300">
                          <ServiceIcon name={svc.icon} className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium text-bright group-hover:text-brand-300">
                          {svc[locale].name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="border-t border-edge bg-panel">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-2xl font-semibold text-bright">
              {s.servicePage.faqTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-7">
              <Faq items={copy.faq} groupName={`faq-${service.slug}`} />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand locale={locale} />

      <JsonLd data={serviceJsonLd(service, locale)} />
      <JsonLd data={faqJsonLd(copy.faq)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Maxventures", url: localizedPageUrl(locale) },
          { name: s.servicePage.breadcrumbServices, url: localizedPageUrl(locale, "/services") },
          { name: copy.name, url: localizedPageUrl(locale, `/services/${service.slug}`) },
        ])}
      />
    </>
  );
}
