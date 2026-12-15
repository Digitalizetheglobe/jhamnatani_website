"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { img } from "@/components/landingpage/ace-crossroads/lib/data";
import { useEnquiry } from "./enquiry";
import { scrollToTarget } from "./ScrollFX";
import { Eyebrow, SplitText } from "./ui";

const spaces = [
  {
    id: "space-showrooms",
    title: "Premium Showrooms",
    interest: "Premium Showroom",
    description: "28 feet high showrooms with 9 metre frontage for impressive brand presence.",
    image: img("1519567241046-7f570eee3ce6", 1600),
  },
  {
    id: "space-retail",
    title: "Retail Shops",
    interest: "Retail Shop",
    description: "14 feet high retail spaces with a 15 metre planned retail frontage.",
    image: img("1567449303078-57ad995bd17a", 1600),
  },
  {
    id: "space-offices",
    title: "Office Spaces",
    interest: "Office Space",
    description: "Commercial workplaces designed for businesses and entrepreneurs.",
    image: img("1497366811353-6870744d04b2", 1600),
  },
];

const N = spaces.length;
/** Vertical scroll distance (svh) per slide transition so all 3 are viewed before moving down. */
const STEP_VH = 95;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function CommercialSpaces() {
  const { open } = useEnquiry();
  const [active, setActive] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let cur = 0;
    let lastApplied = NaN;
    let running = false;

    const apply = (pos: number) => {
      const w = stageRef.current?.clientWidth || window.innerWidth;
      const cardW = w < 640 ? Math.min(w * 0.78, 330) : w < 1024 ? Math.min(w * 0.48, 410) : Math.min(w * 0.34, 480);
      const gap = w < 640 ? 20 : w < 1024 ? 40 : 58;
      const stepPx = cardW + gap;
      const zStep = w < 640 ? 40 : 90;
      // Keep every visible card (including rotated outer edges) in positive Z so Chromium/Edge 3D hit-testing never drops clicks
      const zBase = 3.5 * zStep;
      const perspective = 1300;

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = i - pos; // negative = left of center, 0 = center, positive = right of center
        const abs = Math.abs(d);
        const x = d * stepPx;
        const z = zBase - abs * zStep;
        const ry = clamp(d * 20, -28, 28); // outer edges swing away from viewer (curved panorama)
        const baseScale = Math.max(0.84, 1 - abs * 0.08);
        const scale = reduce ? baseScale : baseScale * ((perspective - z) / (perspective + abs * zStep));
        const opacity = Math.max(0.45, 1 - abs * 0.25);

        el.style.width = `${cardW}px`;
        el.style.marginLeft = `${-cardW / 2}px`;
        el.style.transform = reduce
          ? `translate3d(${x.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`
          : `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(30 - abs * 10));
      });
    };

    const frame = () => {
      const dist = s.offsetHeight - window.innerHeight;
      const p = dist > 0 ? clamp(-s.getBoundingClientRect().top / dist, 0, 1) : 0;
      const target = p * (N - 1);

      cur = reduce ? target : cur + (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.0005) cur = target;

      if (cur !== lastApplied) {
        apply(cur);
        lastApplied = cur;
        const idx = clamp(Math.round(cur), 0, N - 1);
        setActive((prev) => (prev === idx ? prev : idx));
      }

      raf = running || cur !== target ? requestAnimationFrame(frame) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(s);

    const onResize = () => {
      lastApplied = NaN;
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
    const s = sectionRef.current;
    if (!s) return;
    const clamped = clamp(idx, 0, N - 1);
    const dist = s.offsetHeight - window.innerHeight;
    const top = s.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(top + (clamped / (N - 1)) * dist);
  }, []);

  return (
    <section
      id="spaces"
      ref={sectionRef}
      className="relative bg-cream text-ink"
      style={{ height: `calc(100svh + ${(N - 1) * STEP_VH}svh)` }}
    >
      {/* Pinned viewport until all 3 commercial spaces are scrolled through horizontally */}
      <div className="sticky top-[68px] flex h-[calc(100svh-68px)] flex-col justify-between overflow-hidden bg-cream pb-2 pt-12 sm:top-[72px] sm:h-[calc(100svh-72px)] md:pt-16">
        {/* Centered Header */}
        <div className="relative z-20 mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Eyebrow>Commercial Spaces</Eyebrow>
          <h2 className="mt-4 font-serif text-[34px] leading-[1.1] tracking-wide sm:text-[44px] lg:text-[52px]">
            <SplitText
              delay={150}
              lines={[
                { text: "Find the Space", className: "text-zinc-900" },
                { text: "That Fits Your Business.", className: "text-zinc-900" },
              ]}
            />
          </h2>
        </div>

        {/* 3D Curved Panoramic Horizontal Slider Stage */}
        <div
          ref={stageRef}
          className="pointer-events-none relative mt-4 flex w-full flex-1 items-center sm:mt-6"
          style={{ perspective: "1300px", perspectiveOrigin: "50% 50%" }}
        >
          <div className="pointer-events-none relative h-[clamp(245px,44vh,420px)] w-full" style={{ transformStyle: "preserve-3d" }}>
            {spaces.map((sp, i) => {
              const isCurrent = i === active;
              return (
                <div
                  key={sp.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  onClick={() => !isCurrent && goTo(i)}
                  role="group"
                  aria-label={`${sp.title} (${i + 1} of ${N})`}
                  className={`group pointer-events-auto absolute left-1/2 top-0 h-full overflow-hidden rounded-none border border-copper/20 bg-stone will-change-transform ${
                    isCurrent ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <Image
                    src={sp.image}
                    alt={sp.title}
                    fill
                    sizes="(min-width:1024px) 445px, 74vw"
                    priority={i === 0}
                    className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Black overlay for crisp text legibility across the image */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />

                  {/* Card caption */}
                  <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white sm:p-6">
                    <h3 className="whitespace-nowrap font-serif text-[22px] leading-tight text-white sm:text-[26px]">
                      {sp.title}
                    </h3>
                    <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                      <p className="line-clamp-2 text-[15px] font-light leading-snug text-white/90 sm:text-base">
                        {sp.description}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          open(sp.interest);
                        }}
                        className="group pointer-events-auto relative z-20 inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 rounded-none border border-white bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-copper transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)]"
                      >
                        Enquire <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
