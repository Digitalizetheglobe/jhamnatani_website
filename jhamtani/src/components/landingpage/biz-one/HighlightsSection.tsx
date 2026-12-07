"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import { ArrowUpRightIcon } from "./Icons";

interface HighlightsSectionProps {
  onOpenEnquiry: (context?: { title?: string; preference?: string; message?: string }) => void;
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// Per-slide colour pairs (left panel / right panel). Presentation only, data is untouched.
const LEFT_COLORS = [ "#D7c9b8", "#b2967d", "#A0725B"];
const RIGHT_COLORS = ["#fff", "#fff", "#fff"];

const RING_R = 17;
const RING_C = 2 * Math.PI * RING_R;

export default function HighlightsSection({ onOpenEnquiry }: HighlightsSectionProps) {
  const { heading, subheading,  items } = BIZONE_DATA.highlightsSection;
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0 .. items.length - 1

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const raw = clamp(-rect.top / scrollable, 0, 1);
        setProgress(raw * (items.length - 1));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length]);

  const lastIndex = items.length - 1;
  const activeIndex = Math.round(progress);
  const activeItem = items[activeIndex] ?? items[0];

  // Text fades / slides while the colour band is wiping between slides
  const offset = progress - activeIndex; // -0.5 .. 0.5
  const textOpacity = 1 - clamp(Math.abs(offset) * 2.2);
  const textShift = -offset * 70;

  const scrollToChapter = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = clamp(idx, 0, lastIndex);
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetTop =
      window.scrollY +
      el.getBoundingClientRect().top +
      (target / lastIndex) * scrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  // New layer wipes in from the left edge; the previous colour stays visible as a band on the right
  const wipe = (idx: number) => {
    const reveal = idx === 0 ? 1 : clamp(progress - (idx - 1));
    return {
      reveal,
      style: {
        zIndex: idx + 1,
        clipPath: `inset(0% ${(1 - reveal) * 100}% 0% 0%)`,
      } as React.CSSProperties,
    };
  };

  return (
    <section id="highlights" className="relative bg-[#fff] border-b border-[#141414]/15">
      {/* Desktop: scroll-driven split-screen slider */}
      <div ref={trackRef} className="hidden lg:block relative h-[300vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* ---------- Left panel (colour wipe) ---------- */}
          <div className="absolute inset-y-0 left-0 w-[49%] overflow-hidden">
            {items.map((item, idx) => (
              <div
                key={item.id}
                aria-hidden="true"
                className="absolute inset-0 will-change-[clip-path]"
                style={{
                  ...wipe(idx).style,
                  backgroundColor: LEFT_COLORS[idx % LEFT_COLORS.length],
                }}
              />
            ))}
          </div>

          {/* ---------- Right panel (colour wipe) ---------- */}
          <div className="absolute inset-y-0 right-0 w-[51%] overflow-hidden">
            {items.map((item, idx) => (
              <div
                key={item.id}
                aria-hidden="true"
                className="absolute inset-0 will-change-[clip-path]"
                style={{
                  ...wipe(idx).style,
                  backgroundColor: RIGHT_COLORS[idx % RIGHT_COLORS.length],
                }}
              />
            ))}
          </div>

          {/* ---------- Outlined chapter numeral, cropped by the left edge ---------- */}
          <div className="absolute left-0 top-[40%] z-20 w-[11%] overflow-hidden pointer-events-none select-none">
            <span
              className="block font-sans font-light leading-none text-[110px] xl:text-[130px] -ml-[0.32em] transition-opacity duration-150"
              style={{
                color: "transparent",
                WebkitTextStroke: "1px rgba(255,255,255,0.75)",
                opacity: textOpacity,
              }}
            >
              {activeItem.index}
            </span>
          </div>
          <span
            className="absolute left-6 top-[58%] z-20 font-sans text-[10px] text-white/70 pointer-events-none"
            style={{ opacity: textOpacity }}
          >
            / 0{items.length}
          </span>

          {/* ---------- Top bar ---------- */}
          <div className="absolute top-0 left-0 z-30 w-[49%] flex items-center gap-8 px-10 xl:px-12 pt-8 text-white">
            <span className="font-sans text-lg xl:text-xl font-semibold tracking-[0.18em] truncate max-w-[45%]">
              {heading}
            </span>
            <span className="flex items-center gap-2 font-sans text-[11px] text-white/85 truncate">
              <span aria-hidden="true" className="grid grid-cols-2 gap-[2px]">
                <i className="block w-[3px] h-[3px] bg-white/80" />
                <i className="block w-[3px] h-[3px] bg-white/80" />
                <i className="block w-[3px] h-[3px] bg-white/80" />
                <i className="block w-[3px] h-[3px] bg-white/80" />
              </span>
              {subheading}
            </span>
          </div>

          {/* ---------- Left content ---------- */}
          <div className="absolute inset-y-0 left-0 z-20 w-[49%] flex flex-col justify-center pl-[11%] pr-[6%] text-white">
            <div
              className="will-change-transform"
              style={{
                opacity: textOpacity,
                transform: `translateY(${textShift}px)`,
              }}
            >
              <p className="font-sans text-[11px] xl:text-xs text-white/80 mb-5">
                {activeItem.eyebrow}
              </p>

              <h3
                key={activeItem.id}
                className="font-sans font-medium text-[40px] xl:text-[56px] leading-[1.08] tracking-[-0.01em] max-w-[560px]"
              >
                {activeItem.title}
              </h3>

              <div className="mt-8 grid grid-cols-[1.3fr_1fr] gap-8 max-w-[560px]">
                <p className="font-sans text-[11px] xl:text-xs leading-[1.9] text-white/70">
                  {activeItem.desc}
                </p>
                <ul className="space-y-1.5">
                  {activeItem.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="font-sans text-[11px] xl:text-xs leading-snug text-white/90 font-medium"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    title: activeItem.title,
                    message: `I would like more details about "${activeItem.title}" at Jhamtani Bizone.`,
                  })
                }
                className="mt-10 inline-flex items-center gap-4 border border-white/70 px-5 py-2.5 font-sans text-[11px] text-white hover:bg-white hover:text-[#2b2b2b] transition-colors cursor-pointer"
              >
                <span>Explore Specifications</span>
                <span aria-hidden="true" className="block h-px w-6 bg-current" />
              </button>
            </div>
          </div>

          {/* ---------- Bottom controls: dots + arrows ---------- */}
          <div className="absolute bottom-0 left-0 z-30 w-[49%] h-[12%] flex items-center justify-between pl-[11%] pr-[8%]">
            <div className="flex items-center gap-4">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  aria-label={`Go to highlight ${item.index}: ${item.title}`}
                  className="group p-1 cursor-pointer"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${idx === activeIndex
                        ? "w-[6px] h-[6px] bg-white"
                        : "w-[4px] h-[4px] bg-white/45 group-hover:bg-white/80"
                      }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-white">
              <button
                type="button"
                onClick={() => scrollToChapter(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous highlight"
                className="p-1 opacity-70 hover:opacity-100 disabled:opacity-30 transition-opacity cursor-pointer disabled:cursor-default"
              >
                <svg width="34" height="10" viewBox="0 0 34 10" fill="none" aria-hidden="true">
                  <path d="M33 5H1M5 1L1 5l4 4" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => scrollToChapter(activeIndex + 1)}
                disabled={activeIndex === lastIndex}
                aria-label="Next highlight"
                className="relative w-[38px] h-[38px] grid place-items-center cursor-pointer disabled:cursor-default"
              >
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 38 38" fill="none" aria-hidden="true">
                  <circle cx="19" cy="19" r={RING_R} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <circle
                    cx="19"
                    cy="19"
                    r={RING_R}
                    stroke="#fff"
                    strokeWidth="1"
                    strokeDasharray={RING_C}
                    strokeDashoffset={RING_C * (1 - progress / lastIndex)}
                  />
                </svg>
                <svg width="20" height="10" viewBox="0 0 20 10" fill="none" aria-hidden="true">
                  <path d="M0 5h18M14 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
            </div>
          </div>

          {/* ---------- Framed image (wipes in from the left) ---------- */}
          <div className="absolute z-10 left-[calc(49%+6.9%)] right-[6.3%] top-[11%] bottom-[12%] overflow-hidden bg-black/5">
            {items.map((item, idx) => {
              const { reveal, style } = wipe(idx);
              const zoom = 1 + (1 - reveal) * 0.06;
              return (
                <div
                  key={item.id}
                  className="absolute inset-0 will-change-[clip-path]"
                  style={style}
                >
                  <div className="relative w-full h-full" style={{ transform: `scale(${zoom})` }}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      priority={idx === 0}
                      quality={95}
                      sizes="40vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* ---------- Right top: counter ---------- */}
          <div className="absolute z-20 top-8 right-[6.3%] font-sans text-[11px] tracking-[0.2em] text-[#2b2b2b]/70">
            0{activeIndex + 1} / 0{items.length}
          </div>

          {/* ---------- Right bottom: description + specification link ---------- */}
          <div className="absolute z-20 bottom-0 left-[calc(49%+6.9%)] right-[6.3%] h-[12%] flex items-center justify-between gap-8">
           
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry({
                  title: activeItem.title,
                  message: `I would like more details about "${activeItem.title}" at Jhamtani Bizone.`,
                })
              }
              className="inline-flex items-center gap-1.5 shrink-0 font-sans text-[11px] text-[#9A4F3C] hover:text-[#2b2b2b] transition-colors cursor-pointer"
            >
              <span>Specification</span>
              <ArrowUpRightIcon className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg): full uncropped stack */}
      <div className="lg:hidden max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="pb-10 border-b border-[#141414]/15">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0725B] mb-3">
            {subheading}
          </p>
          <h2 className="font-serif font-light text-4xl sm:text-5xl leading-[1.06] text-[#191F26]">
            {heading}
          </h2>
          {/* <p className="mt-4 text-[15px] text-[#4B525B] leading-relaxed">{description}</p> */}
        </div>

        <div className="divide-y divide-[#141414]/15">
          {items.map((item, idx) => (
            <article key={item.id} className="py-12 space-y-6">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#A0725B]">{item.index}</span>
                <span className="text-[#6E757E]">{item.eyebrow}</span>
              </div>

              <div
                className="relative aspect-[2/3] w-full max-w-md mx-auto overflow-hidden border border-[#141414]/15"
                style={{ backgroundColor: RIGHT_COLORS[idx % RIGHT_COLORS.length] }}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  quality={92}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>

              <div
                className="p-6 text-white space-y-4"
                style={{ backgroundColor: LEFT_COLORS[idx % LEFT_COLORS.length] }}
              >
                <h3 className="font-sans font-medium text-3xl leading-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed text-white/75">{item.desc}</p>
                <ul className="space-y-1.5 text-xs font-medium text-white/90">
                  {item.metrics.map((metric) => (
                    <li key={metric}>{metric}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry({
                      title: item.title,
                      message: `I would like more details about "${item.title}" at Jhamtani Bizone.`,
                    })
                  }
                  className="inline-flex items-center gap-4 border border-white/70 px-5 py-2.5 text-[11px] text-white cursor-pointer"
                >
                  <span>Explore Specifications</span>
                  <span aria-hidden="true" className="block h-px w-6 bg-current" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}