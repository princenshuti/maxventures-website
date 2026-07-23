"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useSeen } from "@/lib/useSeen";

const EASE = [0.22, 1, 0.36, 1] as const;

export function DeliveryRail({
  steps,
}: {
  steps: { name: string; desc: string }[];
  /** Kept for call-site compatibility; the v2 rail styling is theme-token based. */
  dark?: boolean;
}) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const reduce = useReducedMotion();
  const show = seen || !!reduce;

  return (
    <div ref={ref} className="relative">
      <motion.div
        aria-hidden="true"
        className="absolute top-5 right-0 left-0 hidden h-0.5 origin-left rounded-full lg:block"
        style={{
          backgroundImage: "linear-gradient(90deg, #2f6bf0, #8b5cf6 52%, #f97316)",
          boxShadow: "0 0 18px rgb(139 92 246 / 0.55)",
        }}
        initial={reduce ? false : { scaleX: 0 }}
        animate={show ? { scaleX: 1 } : undefined}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <ol className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
        {steps.map((step, i) => (
          <motion.li
            key={step.name}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: i * 0.12, ease: EASE }}
          >
            <div className="btn-grad relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full font-(family-name:--font-display) text-sm font-semibold">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-3 font-(family-name:--font-display) text-base font-semibold text-bright">
              {step.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-dim">{step.desc}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
