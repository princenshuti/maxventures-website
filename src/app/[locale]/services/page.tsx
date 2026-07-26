import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/content/site";
import { engines, servicesByEngine } from "@/content/services";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { ServiceIcon } from "@/components/ServiceIcon";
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
    path: "/services",
    title:
      locale === "en"
        ? "IT, Security & Infrastructure Services in Rwanda"
        : "Services IT, sécurité et infrastructure au Rwanda",
    description:
      locale === "en"
        ? "Fifteen service lines across technology, smart infrastructure and commercial supply — managed IT, cybersecurity, CCTV, AV, HVAC, MEP, leasing and more."
        : "Quinze lignes de service : technologie, infrastructure intelligente et fourniture commerciale — infogérance, cybersécurité, CCTV, AV, climatisation, MEP, location et plus.",
  });
}

export default async function ServicesPage({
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
            <h1 className="max-w-3xl font-(family-name:--font-display) text-4xl font-semibold text-bright sm:text-5xl">
              {s.servicesSection.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-dim">{s.servicesSection.lead}</p>
          </div>
        </div>
      </section>

      {engines.map((engine, i) => (
        <section key={engine} className={i % 2 === 0 ? "bg-void" : "bg-panel"}>
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Reveal>
              <h2 className="font-(family-name:--font-display) text-2xl font-semibold text-brand-300 sm:text-3xl">
                {s.engines[engine]}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-dim">{s.engineLeads[engine]}</p>
            </Reveal>
            <StaggerGroup className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {servicesByEngine(engine).map((svc) => (
                <StaggerItem key={svc.slug} className="h-full">
                  <Link
                    href={`/${locale}/services/${svc.slug}`}
                    className="flex h-full flex-col rounded-xl border border-edge bg-panel p-6 shadow-card transition-shadow duration-200 hover:shadow-card-lg"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                      <ServiceIcon name={svc.icon} className="h-5.5 w-5.5" />
                    </span>
                    <h3 className="mt-4 font-(family-name:--font-display) text-lg font-semibold text-bright">
                      {svc[locale].name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-dim">{svc[locale].short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-(family-name:--font-display) text-sm font-semibold text-brand-300">
                      {locale === "en" ? "Learn more" : "En savoir plus"}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      ))}

      <CtaBand locale={locale} />
    </>
  );
}
