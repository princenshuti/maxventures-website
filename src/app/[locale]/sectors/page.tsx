import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Factory, GraduationCap, HeartHandshake, Landmark, Store } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { clients, sectors, ui } from "@/content/site";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { CaseStudyList } from "@/components/CaseStudyList";
import { CtaBand } from "@/components/CtaBand";

const sectorIcons = [Landmark, Building2, Factory, HeartHandshake, GraduationCap, Store];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  return pageMetadata({
    locale,
    path: "/sectors",
    title:
      locale === "en"
        ? "Sectors & References — Government, Education, Enterprise"
        : "Secteurs & références — Public, Éducation, Entreprise",
    description:
      locale === "en"
        ? "Maxventures serves government institutions, schools, enterprises, SMEs and development organisations across Rwanda. Reference letters available for tenders."
        : "Maxventures sert institutions publiques, écoles, entreprises, PME et organisations de développement au Rwanda. Lettres de référence disponibles pour appels d'offres.",
  });
}

export default async function SectorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const s = ui[locale];

  return (
    <>
      <section className="grid-texture bg-void">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="rise-lcp">
            <p className="font-(family-name:--font-display) text-sm font-medium tracking-wider text-ember-300 uppercase">
              {s.nav.sectors}
            </p>
            <h1 className="mt-3 max-w-3xl font-(family-name:--font-display) text-4xl font-semibold text-bright sm:text-5xl">
              {s.sectorsPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">{s.sectorsPage.lead}</p>
          </div>
        </div>
      </section>

      <section className="bg-void">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector, i) => {
              const Icon = sectorIcons[i % sectorIcons.length];
              return (
                <StaggerItem key={sector.en} className="h-full">
                  <div className="flex h-full items-center gap-4 rounded-xl border border-edge bg-panel p-6 shadow-card">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <p className="font-(family-name:--font-display) font-semibold text-bright">{sector[locale]}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          <div className="mt-16">
            <Reveal>
              <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-bright">
                {s.sectorsPage.clientsTitle}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-dim">{s.sectorsPage.clientsLead}</p>
            </Reveal>
            <StaggerGroup className="mt-8 flex flex-wrap gap-3" each={0.03}>
              {clients.map((client) => (
                <StaggerItem key={client}>
                  <span className="inline-flex rounded-full border border-edge bg-panel px-4 py-2 text-sm font-medium text-bright shadow-card">
                    {client}
                  </span>
                </StaggerItem>
              ))}
              <StaggerItem>
                <span className="inline-flex rounded-full border border-dashed border-brand-300/60 px-4 py-2 text-sm font-semibold text-brand-300">
                  {s.sectorsPage.andMore} +
                </span>
              </StaggerItem>
            </StaggerGroup>
          </div>

          <div id="case-studies" className="mt-16 scroll-mt-24">
            <Reveal>
              <p className="font-(family-name:--font-display) text-sm font-medium tracking-wider text-ember-300 uppercase">
                {s.caseStudiesPage.eyebrow}
              </p>
              <h2 className="mt-2 font-(family-name:--font-display) text-3xl font-semibold text-bright">
                {s.caseStudiesPage.title}
              </h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-dim">{s.caseStudiesPage.lead}</p>
            </Reveal>
            <div className="mt-8">
              <CaseStudyList locale={locale} />
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 rounded-xl border border-edge bg-panel p-8 shadow-card">
              <h2 className="font-(family-name:--font-display) text-2xl font-semibold text-bright">
                {s.sectorsPage.referencesTitle}
              </h2>
              <p className="mt-3 max-w-[75ch] leading-relaxed text-dim">{s.sectorsPage.referencesBody}</p>
              <Link
                href={`/${locale}/contact`}
                className="mt-6 inline-flex rounded-lg btn-grad px-5 py-2.5 font-(family-name:--font-display) text-sm font-semibold text-white transition-colors hover:brightness-110"
              >
                {s.sectorsPage.requestReferences}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
