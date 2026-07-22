"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { company, ui } from "@/content/site";
import { services } from "@/content/services";

export function RfqForm({ locale }: { locale: Locale }) {
  const f = ui[locale].contactPage.form;
  const [fields, setFields] = useState({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const set = (key: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields((prev) => ({ ...prev, [key]: e.target.value }));

  const buildText = () =>
    [
      `${f.name}: ${fields.name}`,
      `${f.organisation}: ${fields.organisation}`,
      `${f.email}: ${fields.email}`,
      `${f.phone}: ${fields.phone}`,
      `${f.service}: ${fields.service}`,
      "",
      fields.message,
    ].join("\n");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `RFQ — ${fields.service || "General"} — ${fields.organisation || fields.name}`;
    window.location.href = `mailto:${company.emails.sales}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildText())}`;
  };

  const whatsappHref = () =>
    `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(buildText())}`;

  const inputCls =
    "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-body/50 focus:border-navy-700";
  const labelCls = "mb-1.5 block text-sm font-medium text-ink-900";

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-white p-6 shadow-card sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="rfq-name" className={labelCls}>
            {f.name} <span aria-hidden="true" className="text-accent-600">*</span>
          </label>
          <input id="rfq-name" required value={fields.name} onChange={set("name")} className={inputCls} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="rfq-org" className={labelCls}>{f.organisation}</label>
          <input id="rfq-org" value={fields.organisation} onChange={set("organisation")} className={inputCls} autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="rfq-email" className={labelCls}>
            {f.email} <span aria-hidden="true" className="text-accent-600">*</span>
          </label>
          <input id="rfq-email" type="email" required value={fields.email} onChange={set("email")} className={inputCls} autoComplete="email" />
        </div>
        <div>
          <label htmlFor="rfq-phone" className={labelCls}>{f.phone}</label>
          <input id="rfq-phone" type="tel" value={fields.phone} onChange={set("phone")} className={inputCls} autoComplete="tel" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="rfq-service" className={labelCls}>{f.service}</label>
          <select id="rfq-service" value={fields.service} onChange={set("service")} className={inputCls}>
            <option value="">{f.servicePlaceholder}</option>
            {services.map((svc) => (
              <option key={svc.slug} value={svc[locale].name}>
                {svc[locale].name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="rfq-message" className={labelCls}>
            {f.message} <span aria-hidden="true" className="text-accent-600">*</span>
          </label>
          <textarea id="rfq-message" required rows={5} value={fields.message} onChange={set("message")} className={inputCls} />
          <p className="mt-1.5 text-xs text-body/80">{f.messageHint}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-accent-600 px-6 py-3 font-(family-name:--font-display) text-sm font-semibold text-white transition-colors hover:bg-accent-700"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {f.submit}
        </button>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 font-(family-name:--font-display) text-sm font-medium text-ink-900 transition-colors hover:border-navy-700 hover:text-navy-700"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {f.whatsappCta}
        </a>
      </div>
      <p className="mt-3 max-w-[65ch] text-xs leading-relaxed text-body/80">{f.note}</p>
    </form>
  );
}
