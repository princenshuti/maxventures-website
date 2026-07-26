import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { company, futureDirections, ui } from "@/content/site";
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
    path: "/about",
    title: locale === "en" ? "About Maxventures — Kigali, Rwanda" : "À propos de Maxventures — Kigali, Rwanda",
    description:
      locale === "en"
        ? "Maxventures is a Kigali-based technology and general trading company: one accountable partner for IT, security, infrastructure and supply across Rwanda."
        : "Maxventures est une entreprise de technologie et de négoce basée à Kigali : un partenaire unique pour l'IT, la sécurité, l'infrastructure et la fourniture au Rwanda.",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const s = ui[locale];

  const intro =
    locale === "en"
      ? "Maxventures is a Kigali-based technology and general trading company helping organisations procure, implement, secure and support modern business infrastructure. We combine IT consulting, cybersecurity, cloud services, hardware and software supply, CCTV, audio-visual systems, equipment leasing, HVAC, MEP services, technical support and general trading into one accountable delivery model."
      : "Maxventures est une entreprise de technologie et de négoce général basée à Kigali qui aide les organisations à acquérir, déployer, sécuriser et soutenir leurs infrastructures modernes. Nous réunissons conseil IT, cybersécurité, services cloud, fourniture de matériel et de logiciels, vidéosurveillance, audiovisuel, location d'équipements, climatisation, services MEP, support technique et négoce général dans un seul modèle de livraison responsable.";

  const identity = [
    { k: locale === "en" ? "Legal name" : "Raison sociale", v: company.legalName },
    { k: locale === "en" ? "TIN" : "NIF", v: company.tin },
    { k: locale === "en" ? "Address" : "Adresse", v: company.address },
    { k: locale === "en" ? "Phone" : "Téléphone", v: company.phones.join(" / ") },
    { k: "Email", v: `${company.emails.info} · ${company.emails.sales}` },
    { k: locale === "en" ? "Founded" : "Fondée", v: String(company.founded) },
  ];

  return (
    <>
      <section className="grid-texture bg-void">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="rise-lcp">
            <p className="font-(family-name:--font-display) text-sm font-medium tracking-wider text-ember-300 uppercase">
              {s.nav.about}
            </p>
            <h1 className="mt-3 max-w-3xl font-(family-name:--font-display) text-4xl font-semibold text-bright sm:text-5xl">
              {s.aboutPage.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-dim">{intro}</p>
          </div>
        </div>
      </section>

      <section className="bg-void">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border border-edge bg-panel p-7 shadow-card">
              <h2 className="font-(family-name:--font-display) text-lg font-semibold text-brand-300">
                {s.aboutPage.visionTitle}
              </h2>
              <p className="mt-3 leading-relaxed text-dim">{s.aboutPage.vision}</p>
              <h2 className="mt-8 font-(family-name:--font-display) text-lg font-semibold text-brand-300">
                {s.aboutPage.missionTitle}
              </h2>
              <p className="mt-3 leading-relaxed text-dim">{s.aboutPage.mission}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-xl border border-edge bg-panel p-7 shadow-card">
              <h2 className="font-(family-name:--font-display) text-lg font-semibold text-brand-300">
                {s.aboutPage.identityTitle}
              </h2>
              <dl className="mt-4 divide-y divide-edge">
                {identity.map((row) => (
                  <div key={row.k} className="grid grid-cols-3 gap-3 py-3">
                    <dt className="text-sm font-medium text-dim">{row.k}</dt>
                    <dd className="col-span-2 text-sm text-bright">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-edge bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold text-bright">
              {s.aboutPage.futureTitle}
            </h2>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {futureDirections.map((direction) => (
              <StaggerItem key={direction.en.title} className="h-full">
                <div className="h-full rounded-xl border border-edge bg-void p-6">
                  <h3 className="font-(family-name:--font-display) font-semibold text-bright">
                    {direction[locale].title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{direction[locale].desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
