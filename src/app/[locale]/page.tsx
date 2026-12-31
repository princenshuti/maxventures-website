import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { faqJsonLd } from "@/lib/seo";
import { company, homeFaq, sectors, deliverySteps, ui } from "@/content/site";
import { engines, servicesByEngine } from "@/content/services";
import { articles } from "@/content/insights";
import { caseStudies } from "@/content/caseStudies";
import { CountUp, Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { DeliveryRail } from "@/components/DeliveryRail";
import { PixelField } from "@/components/PixelField";
import { VendorMarquee } from "@/components/VendorMarquee";
import { EcosystemTour } from "@/components/tour/EcosystemTour";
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
      <section className="grid-texture relative overflow-hidden bg-void">
        <div aria-hidden="true" className="orb orb-drift -top-40 -right-32 h-[480px] w-[480px] bg-brand-500/25" />
        <div aria-hidden="true" className="orb orb-drift-slow top-1/3 -left-40 h-[420px] w-[420px] bg-grape-500/20" />
        <div aria-hidden="true" className="orb -right-20 -bottom-40 h-80 w-80 bg-ember-500/15" />
        <PixelField />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="rise">
            <p className="font-(family-name:--font-display) text-sm font-medium tracking-wider text-ember-300 uppercase">
              {s.hero.eyebrow}
            </p>
          </div>
          <div className="rise-lcp rise-1">
            <h1 className="text-grad text-grad-anim mt-5 max-w-4xl pb-1 font-(family-name:--font-display) text-4xl leading-[1.12] font-semibold sm:text-5xl lg:text-6xl">
              {s.hero.title}
            </h1>
          </div>
          <div className="rise-lcp rise-2">
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">{s.hero.lead}</p>
          </div>
          <div className="rise rise-3">
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-lg btn-grad px-6 py-3 font-(family-name:--font-display) font-semibold text-white transition-colors duration-200 hover:brightness-110"
              >
                {s.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center rounded-lg border border-edge px-6 py-3 font-(family-name:--font-display) font-medium text-bright transition-colors duration-200 hover:border-brand-300 hover:bg-brand-500/10"
              >
                {s.hero.ctaSecondary}
              </Link>
            </div>
          </div>
          <div className="rise-lcp rise-4">
            <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-edge pt-8 sm:grid-cols-4">
              {s.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="order-2 text-xs tracking-wide text-dim uppercase">{stat.label}</dt>
                  <dd className="font-(family-name:--font-display) text-3xl font-semibold text-bright">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── Trust band ───────────────────────────────────────── */}
      <section className="border-b border-edge bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <Reveal>
            <p className="max-w-3xl text-base leading-relaxed text-dim">{s.trustBand}</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {sectors.map((sector) => (
                <li
                  key={sector.en}
                  className="rounded-full border border-edge bg-void px-4 py-1.5 text-sm font-medium text-bright"
                >
                  {sector[locale]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Problem / response ───────────────────────────────── */}
      <section className="bg-void">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="max-w-2xl font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
              {s.problems.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-dim">{s.problems.lead}</p>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {s.problems.items.map((item) => (
              <StaggerItem key={item.problem}>
                <div className="h-full rounded-xl border border-edge bg-panel p-6 shadow-card">
                  <p className="font-(family-name:--font-display) text-sm font-semibold tracking-wide text-ember-300 uppercase">
                    {item.problem}
                  </p>
                  <p className="mt-3 flex gap-2.5 leading-relaxed text-dim">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <span>{item.response}</span>
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── 3D ecosystem tour ────────────────────────────────── */}
      <EcosystemTour locale={locale} />

      {/* ── Three engines / services ─────────────────────────── */}
      <section className="border-t border-edge bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="max-w-3xl font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
              {s.servicesSection.title}
            </h2>
            <p className="mt-4 leading-relaxed text-dim">{s.servicesSection.lead}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {engines.map((engine, i) => (
              <Reveal key={engine} delay={i * 0.12}>
                <div className="h-full rounded-xl border border-edge bg-void p-6">
                  <h3 className="font-(family-name:--font-display) text-lg font-semibold text-brand-300">
                    {s.engines[engine]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{s.engineLeads[engine]}</p>
                  <ul className="mt-5 space-y-1">
                    {servicesByEngine(engine).map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          href={`/${locale}/services/${svc.slug}`}
                          className="group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-panel"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                            <ServiceIcon name={svc.icon} className="h-4.5 w-4.5" />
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
            ))}
          </div>
          <Reveal delay={0.1}>
            <Link
              href={`/${locale}/services`}
              className="mt-10 inline-flex items-center gap-2 font-(family-name:--font-display) font-semibold text-brand-300 transition-colors hover:text-bright"
            >
              {s.servicesSection.viewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Delivery model ───────────────────────────────────── */}
      <section className="grid-texture border-y border-edge bg-panel2">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
              {s.delivery.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-dim">{s.delivery.lead}</p>
          </Reveal>
          <div className="mt-12">
            <DeliveryRail dark steps={deliverySteps.map((step) => step[locale])} />
          </div>
          <Reveal delay={0.1}>
            <Link
              href={`/${locale}/delivery-model`}
              className="mt-12 inline-flex items-center gap-2 font-(family-name:--font-display) font-medium text-ember-300 transition-colors hover:text-bright"
            >
              {s.delivery.link}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Case studies ─────────────────────────────────────── */}
      <section className="bg-void">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
              {s.caseStudiesPage.homeTitle}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-dim">{s.caseStudiesPage.homeLead}</p>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {caseStudies.map((study) => (
              <StaggerItem key={study.key} className="h-full">
                <Link
                  href={`/${locale}/sectors#case-studies`}
                  className="group flex h-full flex-col rounded-2xl border border-edge bg-panel p-6 shadow-card transition-colors hover:border-brand-300"
                >
                  <p className="text-xs font-medium tracking-wide text-brand-300 uppercase">
                    {study[locale].sector}
                  </p>
                  <h3 className="mt-2 font-(family-name:--font-display) text-lg font-semibold text-bright">
                    {study.client}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-dim">{study[locale].summary}</p>
                  <p className="mt-4 text-sm font-semibold text-dim italic">
                    — {study[locale].quote.author}, {study[locale].quote.role.split(",")[0]}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal delay={0.1}>
            <Link
              href={`/${locale}/sectors#case-studies`}
              className="mt-10 inline-flex items-center gap-2 font-(family-name:--font-display) font-semibold text-brand-300 transition-colors hover:text-bright"
            >
              {s.caseStudiesPage.homeCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Vendor ecosystem ─────────────────────────────────── */}
      <section className="bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
              {s.vendorsSection.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-dim">{s.vendorsSection.lead}</p>
          </Reveal>
          <div className="mt-10">
            <VendorMarquee locale={locale} />
          </div>
          <Reveal delay={0.1}>
            <Link
              href={`/${locale}/vendors`}
              className="mt-10 inline-flex items-center gap-2 font-(family-name:--font-display) font-semibold text-brand-300 transition-colors hover:text-bright"
            >
              {s.vendorsSection.link}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Numbers ──────────────────────────────────────────── */}
      <section className="border-y border-edge bg-void">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 sm:grid-cols-4">
          {[
            { to: 15, suffix: "", label: locale === "en" ? "Service lines" : "Lignes de service" },
            { to: 12, suffix: "+", label: locale === "en" ? "Vendor ecosystems" : "Écosystèmes constructeurs" },
            { to: 6, suffix: "", label: locale === "en" ? "Delivery stages" : "Étapes de livraison" },
            { to: 24, suffix: "/7", label: locale === "en" ? "Support positioning" : "Positionnement support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-(family-name:--font-display) text-4xl font-semibold text-brand-300">
                <CountUp to={stat.to} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-dim">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Insights ─────────────────────────────────────────── */}
      <section className="bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
              {s.insightsSection.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-dim">{s.insightsSection.lead}</p>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestArticles.map((article) => (
              <StaggerItem key={article.slug} className="h-full">
                <Link
                  href={`/${locale}/insights/${article.slug}`}
                  className="flex h-full flex-col rounded-xl border border-edge bg-void p-6 shadow-card transition-shadow duration-200 hover:shadow-card-lg"
                >
                  <time dateTime={article.date} className="text-xs font-medium tracking-wide text-dim uppercase">
                    {new Date(article.date).toLocaleDateString(locale === "en" ? "en-GB" : "fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <h3 className="mt-3 font-(family-name:--font-display) text-lg leading-snug font-semibold text-bright">
                    {article[locale].title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-dim">{article[locale].excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-(family-name:--font-display) text-sm font-semibold text-brand-300">
                    {s.insightsSection.readMore}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col gap-5 rounded-xl border border-edge bg-void p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-lg text-sm leading-relaxed text-dim">
                {locale === "en"
                  ? "Follow Maxventures for practical technology guidance, service updates and product availability."
                  : "Suivez Maxventures pour des conseils technologiques, les actualités de nos services et la disponibilité des produits."}
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: "LinkedIn", href: company.social.linkedin },
                  { name: "Instagram", href: company.social.instagram },
                  { name: "Facebook", href: company.social.facebook },
                ].map(({ name, href }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-lg border border-edge px-4 py-2.5 text-sm font-semibold text-brand-300 transition-colors hover:border-brand-300 hover:text-bright focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {name}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="border-t border-edge bg-void">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
              {s.faqSection.title}
            </h2>
            <p className="mt-4 leading-relaxed text-dim">{s.faqSection.lead}</p>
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
