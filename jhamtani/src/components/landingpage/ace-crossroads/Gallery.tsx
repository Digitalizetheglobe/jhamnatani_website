"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { gallery } from "@/components/landingpage/ace-crossroads/lib/data";
import { SectionHeading } from "./ui";

const N = gallery.length;
const AUTO_MS = 2600;
const OFFSETS = [-3, -2, -1, 0, 1, 2, 3] as const;

const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * Pure numeric pixel arc transform so both left and right movements
 * animate smoothly on the GPU without calc()/clamp() interpolation glitches.
 * Outer cards stay inside the max-w-[1280px] horizontal rail without clipping.
 */
function arcStyle(offset: number, stageWidth: number, cardW: number, cardH: number): CSSProperties {
  const gutter = stageWidth < 640 ? 24 : 64;
  const halfSpan = Math.max(150, (Math.min(stageWidth, 1280) - gutter) / 2);
  const scale2 = 0.48;
  const rot2Deg = 12;
  const rot2Rad = (rot2Deg * Math.PI) / 180;
  // Exact half-width of the rotated landscape card plus border so left/right edges stay unclipped
  const halfOuterCard = ((cardW * Math.cos(rot2Rad) + cardH * Math.sin(rot2Rad)) * scale2) / 2 + 8;

  const x2 = Math.max(100, halfSpan - halfOuterCard);
  const x1 = x2 * 0.54;
  const x3 = x2 + cardW * 0.38;

  const abs = Math.abs(offset);
  const sign = Math.sign(offset);

  const x = abs === 0 ? 0 : abs === 1 ? sign * x1 : abs === 2 ? sign * x2 : sign * x3;
  const y = abs === 0 ? 0 : abs === 1 ? 46 : abs === 2 ? 124 : 196;
  const rot = abs === 0 ? 0 : abs === 1 ? sign * 6 : abs === 2 ? sign * rot2Deg : sign * 18;
  const scale = abs === 0 ? 1 : abs === 1 ? 0.68 : abs === 2 ? scale2 : 0.36;
  const opacity = abs === 0 ? 1 : abs === 1 ? 0.96 : abs === 2 ? 0.88 : 0;
  const zIndex = abs === 0 ? 30 : abs === 1 ? 20 : abs === 2 ? 10 : 0;

  return {
    transform: `translate3d(${x.toFixed(1)}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`,
    opacity,
    zIndex,
    pointerEvents: abs <= 2 ? "auto" : "none",
  };
}

export default function Gallery() {
  // Unbounded slot index so wrapping from last -> first (and first -> last) slides smoothly in both directions
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [stageWidth, setStageWidth] = useState(1280);
  const stageRef = useRef<HTMLDivElement>(null);

  const active = mod(index, N);
  const current = gallery[active];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setStageWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const step = useCallback((dir: number) => {
    setIndex((v) => v + dir);
  }, []);

  // Continuous leftward auto-slider (resets timer after any manual click, pauses when lightbox is open)
  useEffect(() => {
    if (lightboxOpen) return;
    const id = window.setTimeout(() => {
      setIndex((v) => v + 1);
    }, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [index, lightboxOpen]);

  // Lightbox keyboard navigation + body scroll lock (also pauses Lenis via ScrollFX)
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, step]);

  // Landscape proportions (16:10) match widescreen renders so left & right sides aren't cropped
  const cardW = stageWidth < 640 ? 240 : stageWidth < 1024 ? 320 : 440;
  const cardH = Math.round(cardW * 0.625);

  return (
    <section
      id="gallery"
      className="relative bg-cream pb-0 pt-12 text-ink md:pt-16"
    >
      {/* Centered editorial header */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          center
          eyebrow="Project Gallery"
          title="A Closer Look at"
          accent="ACE Crossroads."
          text="Explore the exterior elevation, double height showrooms, high street retail frontage, 6 metre open corridor, office spaces and commercial entrance."
        />
        <div className="mt-4 text-center text-[11px] font-semibold tracking-[0.24em] text-copper">
          {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </div>
      </div>

      {/* Symmetric Arc / Fan Auto-Scrolling Slider */}
      <div ref={stageRef} className="relative mt-8 overflow-x-clip pb-4 pt-2">
        <div className="relative mx-auto h-[230px] w-full sm:h-[300px] lg:h-[370px]">
          {OFFSETS.map((offset) => {
            const slot = index + offset;
            const item = gallery[mod(slot, N)];
            const isCenter = offset === 0;
            const style = arcStyle(offset, stageWidth, cardW, cardH);

            return (
              <button
                key={slot}
                type="button"
                onClick={() => (isCenter ? setLightboxOpen(true) : step(offset))}
                aria-label={isCenter ? `Open ${item.title} in full view` : `View ${item.title}`}
                aria-current={isCenter ? "true" : undefined}
                style={{
                  ...style,
                  width: cardW,
                  height: cardH,
                  marginLeft: -cardW / 2,
                }}
                className={`group absolute left-1/2 top-0 cursor-pointer rounded-none border-[6px] border-white bg-white p-0 shadow-[0_24px_60px_-18px_rgba(25,31,38,0.22)] transition-[transform,opacity,box-shadow] duration-[850ms] ease-luxe ${isCenter ? "hover:shadow-[0_30px_70px_-16px_rgba(160,114,91,0.32)]" : "hover:opacity-100"
                  }`}
              >
                <span className="relative block h-full w-full overflow-hidden rounded-none bg-stone">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="440px"
                    priority={Math.abs(offset) <= 1}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {isCenter && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-none border border-white/60 bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <Expand size={14} />
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Left & Right Arrow Controls + Active Title */}
        <div className="mx-auto mt-4 flex max-w-[1280px] flex-col items-center gap-6 px-5 sm:px-8">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous gallery image"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-copper/35 bg-white text-copper shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)]"
            >
              <ChevronLeft size={18} />
            </button>

            <div key={active} className="min-w-[200px] text-center animate-pop-in sm:min-w-[300px]">
              <div className="font-serif text-[22px] leading-tight text-ink sm:text-[26px]">{current.title}</div>
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next gallery image"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-copper/35 bg-white text-copper shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:bg-copper hover:text-white hover:shadow-[0_12px_28px_-10px_rgba(160,114,91,0.4)]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
      {/* Full-Screen Lightbox Modal (portaled to body so it sits above the z-50 Header) */}
      {lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-fade-in sm:p-8"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full image view"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-none border border-white/25 bg-black/40 text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink sm:right-6 sm:top-6"
            >
              <X size={18} />
            </button>

            <div
              className="relative flex w-full max-w-[1200px] flex-1 items-center justify-center animate-pop-in"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous gallery image"
                className="absolute left-0 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-all duration-300 hover:border-copper hover:bg-copper sm:left-2"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="relative h-[68vh] w-full max-w-[980px] sm:h-[76vh]">
                <Image
                  src={current.src}
                  alt={current.title}
                  fill
                  sizes="(min-width:1280px) 980px, 92vw"
                  priority
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next gallery image"
                className="absolute right-0 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-all duration-300 hover:border-copper hover:bg-copper sm:right-2"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="mt-3 max-w-2xl text-center text-white" onClick={(e) => e.stopPropagation()}>
              <div className="text-[11px] font-semibold tracking-[0.24em] text-gold">
                {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
              </div>
              <div className="mt-1 font-serif text-[22px] leading-tight text-white sm:text-[26px]">
                {current.title}
              </div>
              <p className="mt-1 text-xs font-light text-white/75 sm:text-sm">{current.text}</p>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
