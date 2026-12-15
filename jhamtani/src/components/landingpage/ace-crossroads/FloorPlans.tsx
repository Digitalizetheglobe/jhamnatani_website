"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { floorPlans, type FloorPlan } from "@/components/landingpage/ace-crossroads/lib/data";
import { useEnquiry } from "./enquiry";
import FloorPlan3D from "./FloorPlan3D";
import { scrollToTarget } from "./ScrollFX";
import { Eyebrow, SplitText } from "./ui";

const N = floorPlans.length;
/** Vertical scroll distance (svh) per floor plan before moving to the section below. */
const STEP_VH = 90;
/** Brief dwell on each floor plan before smoothly sliding horizontally to the next. */
const HOLD = 0.18;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function holdCurve(p: number): number {
  const total = N - 1;
  if (total <= 0) return 0;
  const raw = clamp01(p) * total;
  const i = Math.min(total - 1, Math.floor(raw));
  const local = raw - i;
  const move = clamp01((local - HOLD) / (1 - 2 * HOLD));
  return i + easeInOut(move);
}

function FloorPlanSlide({ plan, onEnquire }: { plan: FloorPlan; onEnquire: (label: string) => void }) {
  return (
    <div className="flex w-full shrink-0 flex-col items-center gap-4">
      {/* Title above image */}
      <h3 className="font-serif text-[20px] leading-tight text-ink sm:text-[clamp(22px,3.2vh,34px)]">{plan.label}</h3>

      {/* Blurred floor-plan card with centered Lock / Download / Click to Unlock Plan */}
      <button
        type="button"
        onClick={() => onEnquire(plan.label)}
        aria-label={`Unlock ${plan.label} floor plan`}
        className="group relative mx-auto aspect-[1.08/1] h-[clamp(120px,22svh,160px)] max-w-full cursor-pointer overflow-hidden rounded-none border border-copper/20 bg-[#9b958d] text-center shadow-sm sm:h-[clamp(175px,34svh,295px)]"
      >
        {/* Blurred 3D floor-plan preview */}
        <div className="pointer-events-none absolute inset-0 scale-95 blur-[5px] transition-transform duration-500 ease-out group-hover:scale-100">
          <FloorPlan3D plan={plan} />
        </div>

        {/* Muted warm-stone veil for contrast */}
        <div className="absolute inset-0 bg-[#6e6a64]/45 transition-colors duration-300 group-hover:bg-[#5b5751]/55" />

        {/* Centered lock & download CTA */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 sm:px-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/65 bg-white/15 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
            <Lock size={17} strokeWidth={1.75} className="sm:h-5 sm:w-5" />
          </span>
          <span className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white sm:mt-3 sm:text-[13px]">
            DOWNLOAD
          </span>
          <span className="mt-0.5 text-[10.5px] font-medium text-white/95 underline underline-offset-4 sm:mt-1 sm:text-[11.5px]">
            Click to Unlock Plan
          </span>
        </div>
      </button>
    </div>
  );
}

export default function FloorPlans() {
  const [active, setActive] = useState(0);
  const { open } = useEnquiry();

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Scroll-pinned horizontal progression: must slide through all 3 floor plans before continuing down
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let cur = 0;
    let running = false;

    const apply = (pos: number) => {
      track.style.transform = `translate3d(calc(-${pos.toFixed(4)} * (100% + 0.5rem)), 0, 0)`;
    };

    const frame = () => {
      const dist = section.offsetHeight - window.innerHeight;
      const p = dist > 0 ? clamp01(-section.getBoundingClientRect().top / dist) : 0;
      const target = holdCurve(p);

      cur = reduce ? target : cur + (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.0005) cur = target;

      apply(cur);

      const idx = clamp(Math.round(cur), 0, N - 1);
      setActive((prev) => (prev === idx ? prev : idx));

      raf = running || cur !== target ? requestAnimationFrame(frame) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(section);

    const onResize = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("resize", onResize, { passive: true });
    frame();

    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = useCallback((idx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const clamped = clamp(idx, 0, N - 1);
    const dist = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(top + (N > 1 ? (clamped / (N - 1)) * dist : 0));
  }, []);

  return (
    <section
      id="floor-plans"
      ref={sectionRef}
      className="relative bg-cream text-ink"
      style={{ height: `calc(100svh + ${(N - 1) * STEP_VH}svh)` }}
    >
      {/* Pinned viewport below fixed header until all 3 floor plans are viewed horizontally */}
      <div className="sticky top-[72px] flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-x-hidden bg-cream pb-6 pt-3 sm:top-[76px] sm:min-h-[calc(100svh-76px)] sm:pb-8 sm:pt-5 md:pt-6">
        <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between gap-3 px-5 sm:gap-5 sm:px-8">
          {/* Header + Minimal Pill Tabs */}
          <div className="flex shrink-0 flex-col items-center text-center">
            <Eyebrow>Space Configurations and Pricing</Eyebrow>
            <h2 className="mt-1 font-serif text-[26px] leading-[1.06] tracking-wide sm:text-[34px] lg:text-[clamp(30px,4.5vh,48px)]">
              <SplitText
                delay={150}
                lines={[
                  { text: "The Right Space.", className: "text-zinc-900" },
                  { text: "The Right Opportunity.", className: "text-zinc-900" },
                ]}
              />
            </h2>

            {/* Minimal pill switcher */}
            <div className="no-scrollbar mt-2 flex max-w-full items-center gap-1.5 overflow-x-auto sm:mt-3 sm:gap-3">
              {floorPlans.map((p, i) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`cursor-pointer whitespace-nowrap rounded-none border px-2.5 py-1 text-[11px] font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 sm:px-4 sm:py-1.5 sm:text-[13px] ${
                    active === i
                      ? "border-copper bg-copper text-white shadow-[0_10px_24px_-10px_rgba(160,114,91,0.45)]"
                      : "border-copper/30 bg-white text-copper hover:border-copper hover:bg-copper hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Slider flanked by subtle left/right arrows */}
          <div className="relative my-auto flex w-full items-center gap-0">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Previous floor plan"
              className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-none border border-copper/30 bg-white text-copper transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)] disabled:pointer-events-none disabled:opacity-25 sm:flex"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="min-w-0 flex-1 overflow-hidden py-1">
              <div ref={trackRef} className="flex gap-2 will-change-transform">
                {floorPlans.map((plan) => (
                  <FloorPlanSlide key={plan.key} plan={plan} onEnquire={open} />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === N - 1}
              aria-label="Next floor plan"
              className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-none border border-copper/30 bg-white text-copper transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)] disabled:pointer-events-none disabled:opacity-25 sm:flex"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
