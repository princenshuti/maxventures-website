import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { faqJsonLd } from "@/lib/seo";
import { homeFaq, sectors, deliverySteps, ui, vendors } from "@/content/site";
import { engines, servicesByEngine } from "@/content/services";
import { articles } from "@/content/insights";
import { CountUp, Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { DeliveryRail } from "@/components/DeliveryRail";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  // Home inherits the locale layout's default title/description/alternates.
  await params;
  return {};
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const s = ui[locale];
  const faqItems = homeFaq.map((f) => f[locale]);
  const latestArticles = articles.slice(0, 3);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="grid-texture relative overflow-hidden bg-ink-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-navy-700/30 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <Reveal y={16}>
            <p className="font-(family-name:--font-display) text-sm font-medium tracking-wider text-accent-500 uppercase">
              {s.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-5 max-w-4xl font-(family-name:--font-display) text-4xl leading-[1.1] font-semibold text-white sm:text-5xl lg:text-6xl">
              {s.hero.title}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{s.hero.lead}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-6 py-3 font-(family-name:--font-display) font-semibold text-ink-950 transition-colors duration-200 hover:bg-accent-100"
              >
                {s.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3 font-(family-name:--font-display) font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5"
              >
                {s.hero.ctaSecondary}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.45}>
            <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {s.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="order-2 text-xs tracking-wide text-white/60 uppercase">{stat.label}</dt>
                  <dd className="font-(family-name:--font-display) text-3xl font-semibold text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── Trust band ───────────────────────────────────────── */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <Reveal>
            <p className="max-w-3xl text-base leading-relaxed text-body">{s.trustBand}</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {sectors.map((sector) => (
                <li
                  key={sector.en}
                  className="rounded-full border border-line bg-paper px-4 py-1.5 text-sm font-medium text-ink-800"
                >
                  {sector[locale]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Problem / response ───────────────────────────────── */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="max-w-2xl font-(family-name:--font-display) text-3xl font-semibold text-ink-900 sm:text-4xl">
              {s.problems.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-body">{s.problems.lead}</p>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {s.problems.items.map((item) => (
              <StaggerItem key={item.problem}>
                <div className="h-full rounded-xl border border-line bg-white p-6 shadow-card">
                  <p className="font-(family-name:--font-display) text-sm font-semibold tracking-wide text-accent-600 uppercase">
                    {item.problem}
                  </p>
                  <p className="mt-3 flex gap-2.5 leading-relaxed text-body">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-navy-700" aria-hidden="true" />
                    <span>{item.response}</span>
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── Three engines / services ─────────────────────────── */}
      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="max-w-3xl font-(family-name:--font-display) text-3xl font-semibold text-ink-900 sm:text-4xl">
              {s.servicesSection.title}
            </h2>
            <p className="mt-4 leading-relaxed text-body">{s.servicesSection.lead}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {engines.map((engine, i) => (
              <Reveal key={engine} delay={i * 0.12}>
                <div className="h-full rounded-xl border border-line bg-paper p-6">
                  <h3 className="font-(family-name:--font-display) text-lg font-semibold text-navy-700">
                    {s.engines[engine]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{s.engineLeads[engine]}</p>
                  <ul className="mt-5 space-y-1">
                    {servicesByEngine(engine).map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          href={`/${locale}/services/${svc.slug}`}
                          className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-100 text-navy-700">
                            <ServiceIcon name={svc.icon} className="h-4.5 w-4.5" />
                          </span>
                          <span className="text-sm font-medium text-ink-900 group-hover:text-navy-700">
                            {svc[locale].name}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <Link
              href={`/${locale}/services`}
              className="mt-10 inline-flex items-center gap-2 font-(family-name:--font-display) font-semibold text-navy-700 transition-colors hover:text-ink-900"
            >
              {s.servicesSection.viewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Delivery model ───────────────────────────────────── */}
      <section className="grid-texture bg-ink-900">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-white sm:text-4xl">
              {s.delivery.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/70">{s.delivery.lead}</p>
          </Reveal>
          <div className="mt-12">
            <DeliveryRail dark steps={deliverySteps.map((step) => step[locale])} />
          </div>
          <Reveal delay={0.1}>
            <Link
              href={`/${locale}/delivery-model`}
              className="mt-12 inline-flex items-center gap-2 font-(family-name:--font-display) font-medium text-accent-500 transition-colors hover:text-accent-100"
            >
              {s.delivery.link}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Vendor ecosystem ─────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-ink-900 sm:text-4xl">
              {s.vendorsSection.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-body">{s.vendorsSection.lead}</p>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" each={0.05}>
            {vendors.map((vendor) => (
              <StaggerItem key={vendor.name}>
                <div className="rounded-lg border border-line bg-paper px-5 py-4 text-center">
                  <p className="font-(family-name:--font-display) font-semibold text-ink-900">{vendor.name}</p>
                  <p className="mt-0.5 text-xs text-body">{vendor.field[locale]}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal delay={0.1}>
            <Link
              href={`/${locale}/vendors`}
              className="mt-10 inline-flex items-center gap-2 font-(family-name:--font-display) font-semibold text-navy-700 transition-colors hover:text-ink-900"
            >
              {s.vendorsSection.link}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Numbers ──────────────────────────────────────────── */}
      <section className="border-y border-line bg-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 sm:grid-cols-4">
          {[
            { to: 15, suffix: "", label: locale === "en" ? "Service lines" : "Lignes de service" },
            { to: 12, suffix: "+", label: locale === "en" ? "Vendor ecosystems" : "Écosystèmes constructeurs" },
            { to: 6, suffix: "", label: locale === "en" ? "Delivery stages" : "Étapes de livraison" },
            { to: 24, suffix: "/7", label: locale === "en" ? "Support positioning" : "Positionnement support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-(family-name:--font-display) text-4xl font-semibold text-navy-700">
                <CountUp to={stat.to} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-body">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Insights ─────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-ink-900 sm:text-4xl">
              {s.insightsSection.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-body">{s.insightsSection.lead}</p>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestArticles.map((article) => (
              <StaggerItem key={article.slug} className="h-full">
                <Link
                  href={`/${locale}/insights/${article.slug}`}
                  className="flex h-full flex-col rounded-xl border border-line bg-paper p-6 shadow-card transition-shadow duration-200 hover:shadow-card-lg"
                >
                  <time dateTime={article.date} className="text-xs font-medium tracking-wide text-body uppercase">
                    {new Date(article.date).toLocaleDateString(locale === "en" ? "en-GB" : "fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <h3 className="mt-3 font-(family-name:--font-display) text-lg leading-snug font-semibold text-ink-900">
                    {article[locale].title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-body">{article[locale].excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-(family-name:--font-display) text-sm font-semibold text-navy-700">
                    {s.insightsSection.readMore}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-ink-900 sm:text-4xl">
              {s.faqSection.title}
            </h2>
            <p className="mt-4 leading-relaxed text-body">{s.faqSection.lead}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Faq items={faqItems} groupName="home-faq" />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand locale={locale} />
      <JsonLd data={faqJsonLd(faqItems)} />
    </>
  );
}
