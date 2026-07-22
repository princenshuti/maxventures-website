import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/content/site";
import { articles } from "@/content/insights";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { CtaBand } from "@/components/CtaBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  return pageMetadata({
    locale,
    path: "/insights",
    title: locale === "en" ? "Insights — IT & Infrastructure Guidance for Rwanda" : "Actualités — Conseils IT & infrastructure pour le Rwanda",
    description:
      locale === "en"
        ? "Practical guides on CCTV costs, backup testing, IT tenders and infrastructure decisions for organisations in Rwanda — from the Maxventures team."
        : "Guides pratiques sur les coûts CCTV, les tests de sauvegarde, les appels d'offres IT et les décisions d'infrastructure au Rwanda — par l'équipe Maxventures.",
  });
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const s = ui[locale];

  return (
    <>
      <section className="grid-texture bg-ink-950">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <Reveal>
            <h1 className="max-w-3xl font-(family-name:--font-display) text-4xl font-semibold text-white sm:text-5xl">
              {s.insightsSection.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{s.insightsSection.lead}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <StaggerItem key={article.slug} className="h-full">
                <Link
                  href={`/${locale}/insights/${article.slug}`}
                  className="flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-card transition-shadow duration-200 hover:shadow-card-lg"
                >
                  <time dateTime={article.date} className="text-xs font-medium tracking-wide text-body uppercase">
                    {new Date(article.date).toLocaleDateString(locale === "en" ? "en-GB" : "fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <h2 className="mt-3 font-(family-name:--font-display) text-lg leading-snug font-semibold text-ink-900">
                    {article[locale].title}
                  </h2>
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

      <CtaBand locale={locale} />
    </>
  );
}
