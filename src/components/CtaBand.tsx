import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { company, ui } from "@/content/site";
import { Reveal } from "./Motion";

export function CtaBand({ locale }: { locale: Locale }) {
  const s = ui[locale].ctaBand;
  return (
    <section className="grid-texture relative overflow-hidden border-y border-edge bg-panel">
      <div aria-hidden="true" className="orb orb-drift -top-24 -left-24 h-80 w-80 bg-brand-500/25" />
      <div aria-hidden="true" className="orb orb-drift-slow -right-24 -bottom-32 h-96 w-96 bg-ember-500/20" />
      <div className="relative mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <h2 className="max-w-3xl font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
            {s.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-dim">{s.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={`/${locale}/contact`}
              className="btn-grad inline-flex items-center rounded-lg px-6 py-3 font-(family-name:--font-display) font-semibold"
            >
              {s.primary}
            </Link>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-edge px-6 py-3 font-(family-name:--font-display) font-medium text-bright transition-colors duration-200 hover:border-brand-300 hover:bg-brand-500/10"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {s.whatsapp}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
