"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { company, ui } from "@/content/site";
import { services } from "@/content/services";
import { trackLead } from "@/lib/analytics";

type Status = "idle" | "sending" | "sent" | "error";

export function RfqForm({ locale }: { locale: Locale }) {
  const f = ui[locale].contactPage.form;
  const [status, setStatus] = useState<Status>("idle");
  const [fields, setFields] = useState({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    website: "", // honeypot — humans never see or fill this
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

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const r = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await r.json().catch(() => ({ ok: false }));
      if (r.ok && data.ok) {
        setStatus("sent");
        if (!fields.website) trackLead(locale);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const whatsappHref = () =>
    `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(buildText())}`;

  const inputCls =
    "w-full rounded-lg border border-edge bg-void/70 px-3.5 py-2.5 text-sm text-bright placeholder:text-dim/50 focus:border-brand-400";
  const labelCls = "mb-1.5 block text-sm font-medium text-bright";

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-edge bg-panel p-8 shadow-card sm:p-10" role="status">
        <CheckCircle2 className="h-10 w-10 text-brand-300" aria-hidden="true" />
        <p className="mt-4 max-w-[55ch] font-(family-name:--font-display) text-lg font-semibold text-bright">
          {f.sent}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-edge bg-panel p-6 shadow-card sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="rfq-name" className={labelCls}>
            {f.name} <span aria-hidden="true" className="text-ember-300">*</span>
          </label>
          <input id="rfq-name" required value={fields.name} onChange={set("name")} className={inputCls} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="rfq-org" className={labelCls}>{f.organisation}</label>
          <input id="rfq-org" value={fields.organisation} onChange={set("organisation")} className={inputCls} autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="rfq-email" className={labelCls}>
            {f.email} <span aria-hidden="true" className="text-ember-300">*</span>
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
            {f.message} <span aria-hidden="true" className="text-ember-300">*</span>
          </label>
          <textarea id="rfq-message" required rows={5} value={fields.message} onChange={set("message")} className={inputCls} />
          <p className="mt-1.5 text-xs text-dim/80">{f.messageHint}</p>
        </div>
        {/* Honeypot — visually hidden, tab-skipped */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="rfq-website">Website</label>
          <input id="rfq-website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={set("website")} />
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-lg border border-ember-500/40 bg-ember-500/10 px-4 py-3 text-sm leading-relaxed text-ember-300">
          {f.error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-grad inline-flex cursor-pointer items-center gap-2 rounded-lg px-6 py-3 font-(family-name:--font-display) text-sm font-semibold disabled:cursor-wait disabled:opacity-70"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "sending" ? f.sending : f.submit}
        </button>
        <a
          href={`https://wa.me/${company.whatsapp}`}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            window.open(whatsappHref(), "_blank", "noopener,noreferrer");
          }}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-edge px-6 py-3 font-(family-name:--font-display) text-sm font-medium text-bright transition-colors hover:border-brand-300 hover:bg-white/5"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {f.whatsappCta}
        </a>
      </div>
      <p className="mt-3 max-w-[65ch] text-xs leading-relaxed text-dim/80">{f.note}</p>
    </form>
  );
}
