import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ui, vendors } from "@/content/site";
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
    path: "/vendors",
    title:
      locale === "en"
        ? "Technology Ecosystem — Cisco, Fortinet, HPE, Microsoft & More"
        : "Écosystème technologique — Cisco, Fortinet, HPE, Microsoft et plus",
    description:
      locale === "en"
        ? "Maxventures designs, deploys and supports solutions across Cisco, Fortinet, HP/HPE, Sophos, Veeam, Microsoft, Ubiquiti, Kaspersky and more in Rwanda."
        : "Maxventures conçoit, déploie et soutient des solutions Cisco, Fortinet, HP/HPE, Sophos, Veeam, Microsoft, Ubiquiti, Kaspersky et plus au Rwanda.",
  });
}

export default async function VendorsPage({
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
              {s.nav.vendors}
            </p>
            <h1 className="mt-3 max-w-3xl font-(family-name:--font-display) text-4xl font-semibold text-bright sm:text-5xl">
              {s.vendorsPage.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-dim">{s.vendorsPage.lead}</p>
          </div>
        </div>
      </section>

      <section className="bg-void">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" each={0.05}>
            {vendors.map((vendor) => (
              <StaggerItem key={vendor.name} className="h-full">
                <div className="h-full rounded-xl border border-edge bg-panel p-6 shadow-card">
                  <div className="flex h-16 items-center justify-center rounded-lg bg-white px-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/vendors/${vendor.key}.svg`}
                      alt={`${vendor.name} logo`}
                      loading="lazy"
                      width={150}
                      height={32}
                      className="h-8 w-auto max-w-[150px] object-contain"
                    />
                  </div>
                  <p className="mt-4 font-(family-name:--font-display) text-lg font-semibold text-bright">{vendor.name}</p>
                  <p className="mt-1 text-sm text-dim">{vendor.field[locale]}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-dim/80">{s.vendorsPage.note}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
