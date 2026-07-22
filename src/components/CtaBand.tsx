import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { company, ui } from "@/content/site";
import { Reveal } from "./Motion";

export function CtaBand({ locale }: { locale: Locale }) {
  const s = ui[locale].ctaBand;
  return (
    <section className="grid-texture bg-ink-900">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <h2 className="max-w-3xl font-(family-name:--font-display) text-3xl font-semibold text-white sm:text-4xl">
            {s.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">{s.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center rounded-lg bg-accent-500 px-6 py-3 font-(family-name:--font-display) font-semibold text-ink-950 transition-colors duration-200 hover:bg-accent-100"
            >
              {s.primary}
            </Link>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 font-(family-name:--font-display) font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5"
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
