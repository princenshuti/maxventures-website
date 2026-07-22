"use client";

import { motion, useReducedMotion } from "framer-motion";

export function DeliveryRail({
  steps,
  dark = false,
}: {
  steps: { name: string; desc: string }[];
  dark?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        className={`absolute top-5 right-0 left-0 hidden h-px origin-left lg:block ${dark ? "bg-white/20" : "bg-line"}`}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <ol className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
        {steps.map((step, i) => (
          <motion.li
            key={step.name}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={`relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full font-(family-name:--font-display) text-sm font-semibold ${
                dark
                  ? "bg-accent-500 text-ink-950"
                  : "bg-ink-900 text-white"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3
              className={`mt-3 font-(family-name:--font-display) text-base font-semibold ${dark ? "text-white" : "text-ink-900"}`}
            >
              {step.name}
            </h3>
            <p className={`mt-1.5 text-sm leading-relaxed ${dark ? "text-white/70" : "text-body"}`}>
              {step.desc}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
