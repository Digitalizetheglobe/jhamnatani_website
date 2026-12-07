"use client";
import { useEffect } from "react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Click ripple on every .btn
    const ripple = (e: PointerEvent) => {
      const b = (e.target as HTMLElement).closest(".btn") as HTMLElement | null;
      if (!b) return;
      const r = b.getBoundingClientRect();
      const s = Math.max(r.width, r.height);
      const d = document.createElement("span");
      d.className = "rip";
      d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
      b.appendChild(d);
      setTimeout(() => d.remove(), 700);
    };
    document.addEventListener("pointerdown", ripple);

    return () => {
      document.removeEventListener("pointerdown", ripple);
    };
  }, []);
  return <>{children}</>;
}
