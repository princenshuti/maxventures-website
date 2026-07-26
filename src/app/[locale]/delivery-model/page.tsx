import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { deliverySteps, ui } from "@/content/site";
import { Reveal } from "@/components/Motion";
import { DeliveryRail } from "@/components/DeliveryRail";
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
    path: "/delivery-model",
    title:
      locale === "en"
        ? "Delivery Model: Assess → Design → Source → Implement → Secure → Support"
        : "Modèle de livraison : Évaluer → Concevoir → Approvisionner → Déployer → Sécuriser → Soutenir",
    description:
      locale === "en"
        ? "How Maxventures turns a requirement into a reliable, supported operating environment — six accountable stages from assessment to SLA-backed support."
        : "Comment Maxventures transforme un besoin en environnement d'exploitation fiable et soutenu — six étapes responsables, de l'évaluation au support sous SLA.",
  });
}

export default async function DeliveryModelPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const s = ui[locale];
  const steps = deliverySteps.map((step) => step[locale]);

  return (
    <>
      <section className="grid-texture bg-void">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="rise-lcp">
            <p className="font-(family-name:--font-display) text-sm font-medium tracking-wider text-ember-300 uppercase">
              {s.nav.deliveryModel}
            </p>
            <h1 className="mt-3 max-w-3xl font-(family-name:--font-display) text-4xl font-semibold text-bright sm:text-5xl">
              {s.deliveryPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">{s.deliveryPage.lead}</p>
          </div>
        </div>
      </section>

      <section className="bg-void">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <DeliveryRail steps={steps} />
        </div>
      </section>

      <section className="border-t border-edge bg-panel">
        <div className="mx-auto max-w-4xl space-y-6 px-6 py-16">
          {steps.map((step, i) => (
            <Reveal key={step.name} delay={i * 0.05}>
              <div className="flex gap-5 rounded-xl border border-edge bg-void p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-900 font-(family-name:--font-display) text-sm font-semibold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-(family-name:--font-display) text-xl font-semibold text-bright">{step.name}</h2>
                  <p className="mt-1.5 max-w-[65ch] leading-relaxed text-dim">{step.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
