"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { GALLERY_ITEMS } from "@/components/landingpage/ace-abundance/data/content";

interface GalleryProps {
  onOpenLightbox: (index: number) => void;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Gallery({ onOpenLightbox }: GalleryProps) {
  const total = GALLERY_ITEMS.length;
  const [active, setActive] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [vp, setVp] = useState({ w: 1440, h: 900 });
  const [isVisible, setIsVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);
  const justEnteredRef = useRef(false);

  const go = useCallback(
    (i: number) => setActive(((i % total) + total) % total),
    [total]
  );

  // Responsive viewport tracking
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setIsMobile(mq.matches);
      setVp({ w: window.innerWidth, h: window.innerHeight });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Scroll reveal + flag immediate nudge when entering section
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          justEnteredRef.current = true;
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Immediate first slide on entry (~450ms) so user sees motion right away, then every 3s
  useEffect(() => {
    if (!isVisible || paused) return;

    if (justEnteredRef.current) {
      justEnteredRef.current = false;
      const quick = setTimeout(() => setActive((a) => (a + 1) % total), 450);
      return () => clearTimeout(quick);
    }

    const t = setInterval(() => setActive((a) => (a + 1) % total), 3000);
    return () => clearInterval(t);
  }, [isVisible, paused, active, total]);

  const handleCardClick = (idx: number) => {
    if (idx === active) onOpenLightbox(idx);
    else go(idx);
  };

  // Clean staircase geometry: horizontal-focused on mobile, diagonal staircase on desktop
  const cardW = isMobile
    ? Math.min(vp.w * 0.68, 280)
    : Math.min(vp.h * 0.56, vp.w * 0.3) * 0.78;
  const cardH = isMobile ? cardW * 1.22 : cardW / 0.78;
  const centerX = isMobile ? 0 : vp.w * 0.01;
  const centerY = isMobile ? vp.h * 0.03 : vp.h * 0.05;
  const stepX = isMobile ? cardW * 1.12 : cardW * 1.06;
  const stepY = isMobile ? 0 : vp.h * 0.12;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative z-[30] bg-[#0f1218] text-white overflow-hidden"
    >
      {/* Ambient gold glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#c5a880]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#c5a880]/[0.07] blur-[120px]" />

      {/* Thin vertical guide line */}
      <div className="pointer-events-none absolute top-0 bottom-0 left-6 sm:left-12 lg:left-20 w-px bg-white/10" />

      <div className="relative h-[100svh] min-h-[640px] md:h-[115svh] md:min-h-[760px] w-full">
        {/* Heading */}
        <div
          className={`absolute top-10 sm:top-14 left-10 sm:left-16 lg:left-28 z-20 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="block text-xs font-medium uppercase tracking-[0.25em] text-[#c5a880] mb-2.5">
            Gallery
          </span>
          <h2 className="font-serif font-normal leading-[1.02] tracking-tight">
            <span className="block text-3xl sm:text-4xl lg:text-5xl">
              Inside a{" "}
              <em className="text-[#c5a880] font-light italic">Rarer</em>
            </span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl pl-8 sm:pl-16 lg:pl-24 mt-1 text-white/95">
              Way of Living
            </span>
          </h2>
        </div>

        {/* Staircase Carousel */}
        <div
          className="absolute inset-0"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
        >
          {GALLERY_ITEMS.map((item, idx) => {
            // shortest circular offset
            let d = idx - active;
            if (d > total / 2) d -= total;
            if (d < -total / 2) d += total;

            const isActive = d === 0;
            const hidden = Math.abs(d) > 2;
            const scale = isActive ? 1 : Math.abs(d) === 1 ? 0.76 : 0.65;

            return (
              <figure
                key={item.key}
                onClick={() => handleCardClick(idx)}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onKeyDown={(e) => e.key === "Enter" && handleCardClick(idx)}
                tabIndex={hidden ? -1 : 0}
                aria-label={item.title}
                className={`absolute left-1/2 top-1/2 ${
                  isActive ? "cursor-zoom-in" : "cursor-pointer"
                }`}
                style={{
                  width: cardW,
                  height: cardH,
                  transform: `translate(-50%, -50%) translate(${centerX + d * stepX}px, ${
                    centerY - d * stepY
                  }px) scale(${scale})`,
                  opacity: !isVisible ? 0 : hidden ? 0 : isActive ? 1 : Math.abs(d) === 1 ? 0.6 : 0.35,
                  zIndex: 10 - Math.abs(d),
                  pointerEvents: hidden ? "none" : "auto",
                  transition:
                    "transform 1.15s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), filter 0.9s ease",
                  transitionDelay: isVisible ? "0ms" : `${idx * 60}ms`,
                  filter: isActive ? "none" : "grayscale(35%)",
                  backfaceVisibility: "hidden",
                  willChange: "transform, opacity",
                }}
              >
                {/* Caption neatly aligned above card */}
                <figcaption
                  className={`absolute -top-6 left-0 max-w-full truncate text-[0.62rem] sm:text-[0.68rem] tracking-[0.2em] uppercase transition-colors duration-500 ${
                    isActive ? "text-[#c5a880]" : "text-white/45"
                  }`}
                >
                  {item.title}
                </figcaption>

                <div className="group relative w-full h-full overflow-hidden rounded-md shadow-[0_30px_80px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                    style={{ backgroundImage: `url('${item.src}')` }}
                    role="img"
                    aria-label={item.title}
                  />
                  {isActive && (
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-500 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 w-14 h-14 rounded-full border border-white/60 backdrop-blur-sm flex items-center justify-center text-white text-xl">
                        +
                      </span>
                    </div>
                  )}
                </div>
              </figure>
            );
          })}
        </div>

        {/* Bottom Bar: Counter + Prev/Next (non-overlapping on mobile & desktop) */}
        <div
          className={`absolute bottom-14 sm:bottom-10 inset-x-0 px-8 sm:px-14 lg:px-20 z-20 flex items-center justify-between md:justify-center gap-4 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Counter + Progress */}
          <div className="flex items-center gap-3 sm:gap-4 font-serif">
            <span className="text-lg sm:text-2xl text-[#c5a880] w-7 sm:w-8 text-right tabular-nums">
              {pad(active + 1)}
            </span>
            <div className="relative w-16 sm:w-44 h-px bg-white/20 overflow-hidden">
              <span
                className="absolute inset-y-0 left-0 bg-[#c5a880] transition-all duration-700 ease-out"
                style={{ width: `${((active + 1) / total) * 100}%` }}
              />
            </div>
            <span className="text-lg sm:text-2xl text-white/50 w-7 sm:w-8 tabular-nums">
              {pad(total)}
            </span>
          </div>

          {/* Prev / Next */}
          <div className="flex gap-2.5 sm:gap-3 md:absolute md:right-12 lg:right-20">
            {[
              { label: "Previous", dir: -1, path: "M15 19l-7-7 7-7" },
              { label: "Next", dir: 1, path: "M9 5l7 7-7 7" },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                aria-label={`${b.label} image`}
                onClick={() => go(active + b.dir)}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/25 hover:border-[#c5a880] hover:bg-[#c5a880] text-white hover:text-[#0f1218] flex items-center justify-center transition-all duration-300 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={b.path} />
                </svg>
              </button>
            ))}
          </div>
        </div>

        <p className="hidden md:block absolute bottom-4 left-16 lg:left-28 text-[0.65rem] tracking-[0.2em] uppercase text-white/35 z-20">
          Artistic impressions
        </p>
      </div>
    </section>
  );
}
