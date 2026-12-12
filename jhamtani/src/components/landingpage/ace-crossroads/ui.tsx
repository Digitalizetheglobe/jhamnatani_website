"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BadgeCheck, Building2, Car, Cctv, Circle, Coffee, Droplets, Flame, Gem, Layers, Leaf, MapPin,
  ShieldCheck, Store, TrendingUp, Users, Wifi, Zap, type LucideProps,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  BadgeCheck, Building2, Car, Cctv, Coffee, Droplets, Flame, Gem, Layers, Leaf, MapPin,
  ShieldCheck, Store, TrendingUp, Users, Wifi, Zap,
};

/** Render a lucide icon by name (names come from lib/data.ts). */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = iconMap[name] ?? Circle;
  return <C {...props} />;
}

/**
 * Letter-by-letter "roll" hover used across jhamtani.com: each character slides up
 * and a copy slides in from below, staggered 20ms per letter.
 * The trigger ancestor must have the `group` class — or `group/btn` when scope="btn"
 * (use that when the text sits inside another hoverable `group`, e.g. a card).
 */
export function RollText({
  text,
  className = "",
  scope,
}: {
  text: string;
  className?: string;
  scope?: "btn";
}) {
  const chars = Array.from(text);
  const hover = scope === "btn" ? "group-hover/btn:-translate-y-full" : "group-hover:-translate-y-full";
  return (
    <span className={`relative inline-flex ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="relative inline-flex select-none" aria-hidden="true">
        {chars.map((c, i) => {
          const ch = c === " " ? " " : c;
          const style = { transitionDelay: `${Math.min(i * 20, 240)}ms` };
          const cls =
            `inline-block transition-transform duration-500 ease-luxe ${hover} will-change-transform [backface-visibility:hidden]`;
          return (
            <span key={i} className="relative inline-flex overflow-hidden">
              <span className={cls} style={style}>
                {ch}
              </span>
              <span className={`absolute left-0 top-full ${cls}`} style={style}>
                {ch}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** Fades + slides children up when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Counts up from 0 once visible. */
export function Counter({
  value,
  decimals = 0,
  suffix = "",
  duration = 1800,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / duration, 1);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);
  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

type Tone = "light" | "dark";

/** Adds `is-visible` to the element the first time it scrolls into view. */
function useInView<T extends HTMLElement>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/**
 * Heading text revealed word by word: each word rises out of a mask, staggered.
 * Pass several lines to give each its own colour / class.
 */
export function SplitText({
  lines,
  stagger = 70,
  delay = 0,
}: {
  lines: { text: string; className?: string }[];
  stagger?: number;
  delay?: number;
}) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.2);
  let n = 0;
  return (
    <span ref={ref} className={seen ? "is-visible" : ""}>
      <span className="sr-only">{lines.map((l) => l.text).join(" ")}</span>
      <span aria-hidden="true">
        {lines.map((line, li) => (
          <span key={li} className={`block ${line.className ?? ""}`}>
            {line.text.split(" ").map((w, wi) => {
              const d = delay + n++ * stagger;
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
                  <span className="split-word" style={{ transitionDelay: `${d}ms` }}>
                    {w}
                  </span>
                  {" "}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Eyebrow label typed out letter by letter, with a blinking caret while typing. */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: string;
  tone?: Tone;
  className?: string;
}) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.5);
  const [typing, setTyping] = useState(false);
  const chars = Array.from(children);
  const speed = 45;

  useEffect(() => {
    if (!seen) return;
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 300 + chars.length * speed + 600);
    return () => clearTimeout(t);
  }, [seen, chars.length]);

  return (
    <span
      ref={ref}
      className={`inline-flex items-center text-[11px] font-semibold uppercase tracking-widest ${
        className ?? (tone === "dark" ? "text-gold" : "text-muted")
      } ${seen ? "is-visible" : ""}`}
    >
      <span className="relative">
        <span className="sr-only">{children}</span>
        <span aria-hidden="true">
          {chars.map((c, i) => (
            <span key={i} className="type-char" style={{ transitionDelay: `${300 + i * speed}ms` }}>
              {c}
            </span>
          ))}
        </span>
        <span
          aria-hidden="true"
          className={`type-caret absolute -right-2 top-1/2 h-[1.1em] w-px -translate-y-1/2 ${
            tone === "dark" ? "bg-gold" : "bg-copper"
          } ${typing ? "" : "hidden"}`}
        />
      </span>
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  extraLines,
  text,
  center = true,
  tone = "light",
  pureWhite = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  extraLines?: { text: string; className?: string }[];
  text?: string;
  center?: boolean;
  tone?: Tone;
  pureWhite?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow tone={tone} className={pureWhite ? "text-white" : undefined}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`mt-5 font-serif text-[34px] leading-[1.1] tracking-wide sm:text-[44px] lg:text-[52px] ${
          pureWhite ? "text-white" : tone === "dark" ? "text-[#f5f5f5]" : "text-zinc-900"
        }`}
      >
        <SplitText
          delay={250}
          lines={[
            { text: title },
            ...(accent
              ? [
                  {
                    text: accent,
                    className: pureWhite ? "text-white" : tone === "dark" ? "text-gold" : "text-zinc-900",
                  },
                ]
              : []),
            ...(extraLines ?? []),
          ]}
        />
      </h2>
      {text && (
        <p
          className={`mt-6 text-[15px] font-light leading-relaxed sm:text-base ${
            pureWhite ? "text-white" : tone === "dark" ? "text-white/60" : "text-muted"
          } ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}

/* Button styles: crisp sharp edges + unified hover effect site-wide */
const btnBase =
  "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-none px-7 py-3.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 sm:text-xs";

/** Copper outline → copper fill with lift (for light sections). */
export const btnCopper = `${btnBase} border border-copper text-copper hover:-translate-y-0.5 hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)]`;
/** Solid copper <-> white fill (strictly two button colors). */
export const btnCopperSolid = `${btnBase} border border-copper bg-copper text-white shadow-[0_6px_18px_-8px_rgba(160,114,91,0.45)] hover:-translate-y-0.5 hover:bg-white hover:text-copper hover:shadow-[0_14px_30px_-10px_rgba(160,114,91,0.35)]`;
/** Gold outline → gold fill with lift (for dark sections). */
export const btnGold = `${btnBase} border border-gold text-gold hover:-translate-y-0.5 hover:bg-gold hover:text-[#171a1f] hover:shadow-[0_12px_28px_-10px_rgba(197,168,128,0.45)]`;
