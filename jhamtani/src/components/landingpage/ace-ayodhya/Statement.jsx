"use client";

import useScrollVar from "./lib/useScrollVar";
import { clamp } from "./lib/motion";

const WORDS = ["2", "&", "3", "Bed", "Premium", "Residences"];

export default function Statement() {
  // Each word fills with colour in turn as you scroll
  const ref = useScrollVar((p, el) => {
    el.querySelectorAll("[data-word]").forEach((w, i) => {
      w.style.setProperty("--fill", `${clamp(p * (WORDS.length + 0.5) - i) * 100}%`);
    });
  }, 0.85, 0.15);

  return (
    <section ref={ref} className="statement" data-bg="#f6f1e8" data-ink="#1a222c">
      <h2 aria-label={WORDS.join(" ")}>
        {WORDS.map((w) => <span key={w} data-word aria-hidden="true">{w} </span>)}
      </h2>
      <p>Thergaon, Pune</p>
    </section>
  );
}
