"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Children,
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useSeen } from "@/lib/useSeen";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * All reveal animations are driven by the paint-independent useSeen hook and
 * the plain `animate` prop — framer's whileInView / variant propagation proved
 * unreliable in this app and could leave content stuck invisible.
 */

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={seen || reduce ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const GroupCtx = createContext<boolean | null>(null);
const DelayCtx = createContext(0);

export function StaggerGroup({
  children,
  className,
  each = 0.07,
}: {
  children: ReactNode;
  className?: string;
  each?: number;
}) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const items = Children.toArray(children);
  return (
    <div ref={ref} className={className}>
      <GroupCtx.Provider value={seen}>
        {items.map((child, i) => (
          <DelayCtx.Provider key={i} value={i * each}>
            {child}
          </DelayCtx.Provider>
        ))}
      </GroupCtx.Provider>
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const groupSeen = useContext(GroupCtx);
  const delay = useContext(DelayCtx);
  const reduce = useReducedMotion();
  const show = groupSeen === null ? true : groupSeen;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.985 }}
      animate={show || reduce ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.45, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [ref, seen] = useSeen<HTMLSpanElement>(40);
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, reduce]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}
