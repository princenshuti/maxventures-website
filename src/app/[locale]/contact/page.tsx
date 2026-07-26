import type { Metadata } from "next";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { company, ui } from "@/content/site";
import { Reveal } from "@/components/Motion";
import { RfqForm } from "@/components/RfqForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  return pageMetadata({
    locale,
    path: "/contact",
    title:
      locale === "en"
        ? "Contact Maxventures — Free Consultation"
        : "Contacter Maxventures — Consultation gratuite",
    description:
      locale === "en"
        ? "Book a free consultation for IT, security, CCTV, AV, HVAC or MEP projects in Rwanda. Phone, WhatsApp and email — we respond within one business day."
        : "Réservez une consultation gratuite pour vos projets IT, sécurité, CCTV, AV, climatisation ou MEP au Rwanda. Réponse sous un jour ouvrable.",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const s = ui[locale].contactPage;

  return (
    <>
      <section className="grid-texture bg-void">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="rise-lcp">
            <h1 className="max-w-3xl font-(family-name:--font-display) text-4xl font-semibold text-bright sm:text-5xl">
              {s.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">{s.lead}</p>
          </div>
        </div>
      </section>

      <section className="bg-void">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rise-lcp rise-1">
              <RfqForm locale={locale} />
            </div>
          </div>

          <aside className="lg:col-span-2">
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-edge bg-panel p-7 shadow-card">
                <dl className="space-y-6">
                  <div className="flex gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-bright">{s.details.address}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-dim">
                        {company.address}
                        <br />
                        <a
                          href={company.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-brand-300 underline-offset-4 hover:underline"
                        >
                          {s.details.map}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-bright">{s.details.phones}</dt>
                      <dd className="mt-1 space-y-0.5 text-sm text-dim">
                        {company.phones.map((p) => (
                          <p key={p}>
                            <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-brand-300">
                              {p}
                            </a>
                          </p>
                        ))}
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-bright">WhatsApp</dt>
                      <dd className="mt-1 text-sm text-dim">
                        <a
                          href={`https://wa.me/${company.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-brand-300 underline-offset-4 hover:underline"
                        >
                          +{company.whatsapp}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-bright">{s.details.email}</dt>
                      <dd className="mt-1 space-y-0.5 text-sm text-dim">
                        <p>
                          <a href={`mailto:${company.emails.info}`} className="inline-block py-1 hover:text-brand-300">
                            {company.emails.info}
                          </a>
                        </p>
                        <p>
                          <a href={`mailto:${company.emails.sales}`} className="inline-block py-1 hover:text-brand-300">
                            {company.emails.sales}
                          </a>
                        </p>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <div>
                      <dt className="text-sm font-semibold text-bright">{s.details.hours}</dt>
                      <dd className="mt-1 text-sm text-dim">{s.details.hoursValue}</dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-7 flex items-center gap-2.5 border-t border-edge pt-5">
                  {[
                    { name: "Instagram", href: company.social.instagram, Icon: Instagram },
                    { name: "Facebook", href: company.social.facebook, Icon: Facebook },
                    { name: "LinkedIn", href: company.social.linkedin, Icon: Linkedin },
                  ].map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Maxventures on ${name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-edge text-dim transition-colors hover:border-brand-300 hover:text-brand-300"
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
