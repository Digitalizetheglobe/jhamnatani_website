"use client";

import { useEffect } from "react";

/** Scroll smoothly to a y position or element. */
export function scrollToTarget(target: number | HTMLElement, offset = 0) {
  const y =
    typeof target === "number"
      ? target
      : target.getBoundingClientRect().top + window.scrollY;
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: Math.max(0, y + offset),
    behavior: reduce ? "auto" : "smooth",
  });
}

/**
 * Site-wide smooth in-page anchor navigation for ACE Crossroads LP.
 */
export default function ScrollFX() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      scrollToTarget(id === "home" ? 0 : el);
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
