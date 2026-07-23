"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Robust "has this element been seen?" hook.
 *
 * IntersectionObserver alone proved unreliable (it depends on the compositor;
 * it can stay silent in background/hidden tabs and misfired with the sticky
 * 3D section). This hook combines IO with a geometry check on scroll/resize,
 * so reveal animations can never leave content stuck invisible.
 */
export function useSeen<T extends HTMLElement>(margin = 60): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (seen) return;
    const el = ref.current;
    if (!el) return;

    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight - margin && r.bottom > 0) {
        setSeen(true);
        return true;
      }
      return false;
    };

    if (check()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setSeen(true);
      },
      { rootMargin: `${margin}px` }
    );
    io.observe(el);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [seen, margin]);

  return [ref, seen];
}
