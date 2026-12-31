"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { tourStops, tourUi } from "@/content/tour";
import { getService } from "@/content/services";

const BuildingCanvas = dynamic(() => import("./BuildingCanvas"), { ssr: false });

const N = tourStops.length;

export function EcosystemTour({ locale }: { locale: Locale }) {
  const t = tourUi[locale];
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState(true);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.max(0, Math.min(N - 1, Math.round(v * (N - 1)))));
    setStarted(v > 0.015);
  });

  useEffect(() => {
    // Probe browser GPU support after hydration, without blocking the commit.
    const frame = requestAnimationFrame(() => {
      try {
        const c = document.createElement("canvas");
        const gl = c.getContext("webgl2") || c.getContext("webgl");
        setWebgl(!!gl);
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        setWebgl(false);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Mount the WebGL canvas once the section approaches the viewport, and
  // keep tracking visibility so the render loop pauses while off-screen.
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible) setReady(true);
        setInView(visible);
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollToStop = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.offsetTop + (i / (N - 1)) * (el.offsetHeight - window.innerHeight);
    window.scrollTo({ top, behavior: "smooth" });
  };

  const stop = tourStops[active];
  const showTour = webgl && !reduce;

  // onDark = chips rendered over the always-dark 3D viewport (fixed colors);
  // otherwise they sit on theme-aware surfaces and use theme tokens.
  const serviceChips = (slugs: string[], opts: { highlight?: boolean; onDark?: boolean } = {}) =>
    slugs.map((slug) => {
      const svc = getService(slug);
      if (!svc) return null;
      const cls = opts.onDark
        ? opts.highlight
          ? "border-[#a78bfa]/60 text-[#c9b8fb] hover:border-[#a78bfa] hover:text-white"
          : "border-white/20 bg-white/5 text-[#8fb0ff] hover:border-[#8fb0ff] hover:text-white"
        : "border-edge bg-brand-500/10 text-brand-300 hover:border-brand-300 hover:text-bright";
      return (
        <Link
          key={slug}
          href={`/${locale}/services/${slug}`}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${cls}`}
        >
          {svc[locale].name}
        </Link>
      );
    });

  return (
    <section aria-label={t.title} className="relative border-t border-edge bg-void">
      {/* Intro (normal flow, SSR-rendered) */}
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-8">
        <p className="font-(family-name:--font-display) text-sm font-medium tracking-wider text-ember-300 uppercase">
          {t.eyebrow}
        </p>
        <h2 className="mt-3 max-w-3xl font-(family-name:--font-display) text-3xl font-semibold text-bright sm:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-dim">{t.lead}</p>
        {showTour && (
          <a
            href="#after-tour"
            className="mt-3 inline-block text-sm text-dim underline-offset-4 hover:text-bright hover:underline"
          >
            {t.skip} ↓
          </a>
        )}
      </div>

      {/* Screen-reader / SEO summary of every stop */}
      <div className="sr-only">
        <ul>
          {tourStops.map((s) => (
            <li key={s.key}>
              {s[locale].name} — {s[locale].desc}{" "}
              {s.services.map((slug) => {
                const svc = getService(slug);
                return svc ? (
                  <Link key={slug} href={`/${locale}/services/${slug}`}>
                    {svc[locale].name}
                  </Link>
                ) : null;
              })}
            </li>
          ))}
        </ul>
      </div>

      {showTour ? (
        <div ref={sectionRef} className="relative h-[750vh]">
          <div className="sticky top-0 h-screen overflow-hidden bg-deep">
            {ready && (
              <BuildingCanvas progress={scrollYProgress} active={active} locale={locale} paused={!inView} />
            )}

            {/* Stop card */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="glass pointer-events-auto max-w-md rounded-2xl border border-edge p-5 shadow-card-lg sm:p-6"
                >
                  <p className="font-(family-name:--font-display) text-xs font-semibold tracking-widest text-[#fdba74] uppercase">
                    {t.stopLabel} {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-(family-name:--font-display) text-xl font-semibold text-white">
                    {stop[locale].name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{stop[locale].desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {serviceChips(stop.services, { highlight: active === N - 1, onDark: true })}
                    {active === N - 1 && (
                      <Link
                        href={`/${locale}/contact`}
                        className="btn-grad rounded-full px-3.5 py-1 text-xs font-semibold"
                      >
                        {locale === "en" ? "Request Free Consultation" : "Consultation gratuite"}
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress dots */}
            <nav
              aria-label={t.title}
              className="absolute top-1/2 right-4 z-10 flex -translate-y-1/2 flex-col gap-3 sm:right-6"
            >
              {tourStops.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => scrollToStop(i)}
                  aria-label={`${t.stopLabel} ${i + 1}: ${s[locale].name}`}
                  aria-current={active === i ? "step" : undefined}
                  className="flex h-6 w-6 cursor-pointer items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full border transition-all duration-200 ${
                      active === i
                        ? "scale-150 border-transparent bg-ember-500"
                        : "border-white/25 bg-white/10 hover:border-[#8fb0ff]"
                    }`}
                  />
                </button>
              ))}
            </nav>

            {/* Scroll hint */}
            <div
              aria-hidden="true"
              className={`absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-wider text-white/60 uppercase transition-opacity duration-500 sm:flex ${
                started ? "opacity-0" : "opacity-100"
              }`}
            >
              <ArrowDown className="h-4 w-4 animate-bounce text-[#fdba74]" />
              {t.hint}
            </div>
          </div>
        </div>
      ) : (
        /* Fallback: static zone grid (no WebGL / reduced motion) */
        <div className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tourStops.map((s, i) => (
              <div key={s.key} className="rounded-2xl border border-edge bg-panel p-6 shadow-card">
                <p className="font-(family-name:--font-display) text-xs font-semibold tracking-widest text-ember-300 uppercase">
                  {t.stopLabel} {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-(family-name:--font-display) text-lg font-semibold text-bright">
                  {s[locale].name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{s[locale].desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">{serviceChips(s.services)}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-dim/70">{t.fallbackNote}</p>
        </div>
      )}

      <div id="after-tour" />
    </section>
  );
}
