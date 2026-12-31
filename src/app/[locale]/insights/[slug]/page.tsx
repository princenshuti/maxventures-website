import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { localizedPageUrl, articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { ui } from "@/content/site";
import { articles, getArticle } from "@/content/insights";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    locale,
    path: `/insights/${slug}`,
    title: article[locale].metaTitle.replace(" | Maxventures", ""),
    description: article[locale].metaDescription,
  });
}

/** Markdown-lite renderer: "## " → h2, "- " groups → ul, otherwise paragraphs. */
function renderBody(body: string) {
  const blocks = body.split(/\n\n+/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={i} className="mt-10 font-(family-name:--font-display) text-2xl font-semibold text-bright">
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (trimmed.startsWith("- ")) {
      const items = trimmed.split("\n").map((line) => line.replace(/^- /, ""));
      return (
        <ul key={i} className="mt-4 list-disc space-y-2.5 pl-6 text-dim">
          {items.map((item) => {
            const dashIdx = item.indexOf(" — ");
            if (dashIdx > 0 && dashIdx < 60) {
              return (
                <li key={item.slice(0, 40)} className="leading-relaxed">
                  <strong className="font-semibold text-bright">{item.slice(0, dashIdx)}</strong>
                  {item.slice(dashIdx)}
                </li>
              );
            }
            return (
              <li key={item.slice(0, 40)} className="leading-relaxed">
                {item}
              </li>
            );
          })}
        </ul>
      );
    }
    return (
      <p key={i} className="mt-4 leading-relaxed text-dim">
        {trimmed}
      </p>
    );
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const article = getArticle(slug);
  if (!article) notFound();

  const s = ui[locale];
  const copy = article[locale];

  return (
    <>
      <article className="bg-void">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <div className="rise">
            <Link
              href={`/${locale}/insights`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 transition-colors hover:text-bright"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {s.insightsSection.backToInsights}
            </Link>
            <time dateTime={article.date} className="mt-8 block text-xs font-medium tracking-wide text-dim uppercase">
              {new Date(article.date).toLocaleDateString(locale === "en" ? "en-GB" : "fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <h1 className="mt-3 font-(family-name:--font-display) text-3xl leading-tight font-semibold text-bright sm:text-4xl">
              {copy.title}
            </h1>
          </div>
          <div className="rise-lcp rise-1">
            <div className="mt-6 max-w-[70ch]">{renderBody(copy.body)}</div>
            {article.relatedService && (
              <Link
                href={localizedPageUrl(locale, `/services/${article.relatedService.slug}`)}
                className="mt-10 inline-flex rounded-lg border border-edge bg-panel px-5 py-3 text-sm font-semibold text-brand-300 transition-colors hover:text-bright focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {article.relatedService[locale]}
              </Link>
            )}
          </div>
        </div>
      </article>

      <CtaBand locale={locale} />

      <JsonLd
        data={articleJsonLd({
          locale,
          slug: article.slug,
          title: copy.title,
          description: copy.metaDescription,
          date: article.date,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Maxventures", url: localizedPageUrl(locale) },
          { name: s.insightsSection.title, url: localizedPageUrl(locale, "/insights") },
          { name: copy.title, url: localizedPageUrl(locale, `/insights/${article.slug}`) },
        ])}
      />
    </>
  );
}
