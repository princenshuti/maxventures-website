import { BadgeCheck, Quote } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/content/site";
import { caseStudies } from "@/content/caseStudies";
import { Reveal } from "@/components/Motion";

export function CaseStudyList({ locale }: { locale: Locale }) {
  const t = ui[locale].caseStudiesPage;

  return (
    <div className="space-y-8">
      {caseStudies.map((study, i) => {
        const copy = study[locale];
        return (
          <Reveal key={study.key} delay={i === 0 ? 0 : 0.05}>
            <article className="rounded-2xl border border-edge bg-panel p-7 shadow-card sm:p-10">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 className="font-(family-name:--font-display) text-2xl font-semibold text-bright">
                  {study.client}
                </h3>
                <span className="rounded-full border border-edge bg-void px-3.5 py-1 text-xs font-medium tracking-wide text-brand-300 uppercase">
                  {copy.sector}
                </span>
              </div>
              <p className="mt-2 font-(family-name:--font-display) text-lg font-medium text-ember-300">
                {copy.title}
              </p>

              <div className="mt-5 max-w-[75ch] space-y-4">
                {copy.body.map((para) => (
                  <p key={para.slice(0, 32)} className="leading-relaxed text-dim">
                    {para}
                  </p>
                ))}
              </div>

              <p className="mt-6 text-xs font-semibold tracking-wider text-dim/80 uppercase">
                {t.servicesLabel}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {copy.services.map((svc) => (
                  <li
                    key={svc}
                    className="rounded-full border border-edge bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300"
                  >
                    {svc}
                  </li>
                ))}
              </ul>

              <blockquote className="mt-7 rounded-xl border border-edge bg-void p-6">
                <Quote className="h-5 w-5 text-ember-300" aria-hidden="true" />
                <p className="mt-3 max-w-[70ch] leading-relaxed text-bright italic">
                  “{copy.quote.text}”
                </p>
                <footer className="mt-4 text-sm text-dim">
                  <span className="font-semibold text-bright">{copy.quote.author}</span>
                  {" — "}
                  {copy.quote.role}
                </footer>
              </blockquote>

              <p className="mt-5 flex items-center gap-2 text-xs text-dim/80">
                <BadgeCheck className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                {t.certificateNote}
              </p>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
