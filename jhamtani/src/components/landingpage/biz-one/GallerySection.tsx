"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  ExpandIcon,
} from "./Icons";

interface GallerySectionProps {
  onOpenEnquiry: (context?: { title?: string; preference?: string; message?: string }) => void;
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export default function GallerySection({ onOpenEnquiry }: GallerySectionProps) {
  const { heading, description, items } = BIZONE_DATA.gallerySection;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [progress, setProgress] = useState(0); // 0 .. items.length - 1
  const [mobileIdx, setMobileIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const trackRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const track = trackRef.current;
        if (!track) return;
        const rect = track.getBoundingClientRect();
        const scrollable = track.offsetHeight - window.innerHeight;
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

  const activeIdx = Math.min(items.length - 1, Math.max(0, Math.round(progress)));
  const activeItem = items[activeIdx] ?? items[0];

  const scrollToPlate = (idx: number) => {
    const clampedIdx = Math.min(items.length - 1, Math.max(0, idx));
    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetTop =
      window.scrollY +
      track.getBoundingClientRect().top +
      (clampedIdx / (items.length - 1)) * scrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const handleStageMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const goNextLightbox = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % items.length));
  }, [items.length]);

  const goPrevLightbox = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? 0 : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") goNextLightbox();
      if (e.key === "ArrowLeft") goPrevLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, goNextLightbox, goPrevLightbox]);

  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    if (Math.abs(e.deltaY) > 20 || Math.abs(e.deltaX) > 20) {
      wheelLockRef.current = now;
      if (e.deltaY > 0 || e.deltaX > 0) {
        goNextLightbox();
      } else {
        goPrevLightbox();
      }
    }
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#111622] text-[#EEEBE7] border-b border-white/10"
    >
      {/* Desktop: Scroll-Driven 3D Architectural Perspective Corridor (340vh -> 100vh sticky) */}
      <div ref={trackRef} className="hidden lg:block relative h-[340vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between bg-[#111622]">
          {/* Subtle Ambient Backdrop Shifting with Active Architectural Render */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${idx === activeIdx ? "opacity-20" : "opacity-0"
                  }`}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover scale-110 blur-3xl"
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-b from-[#111622]/90 via-[#111622]/65 to-[#111622]/95" />

            {/* Subtle Architectural Hairline Grid */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(197,168,128,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(197,168,128,0.09) 1px, transparent 1px)",
                backgroundSize: "96px 96px",
              }}
            />
          </div>

          {/* Top Architectural HUD */}
          <div className="relative z-20 max-w-7xl w-full mx-auto px-8 lg:px-12 pt-8 pb-5 border-b border-white/10 flex items-end justify-between gap-8 shrink-0">
            <div className="flex items-baseline gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C5A880] mb-1.5">
                  Visual Portfolio
                </p>
                <h2 className="font-serif font-light text-4xl xl:text-[46px] leading-none text-white">
                  {heading}
                </h2>
              </div>
              <span className="h-8 w-px bg-white/15" />
              <p className="text-xs xl:text-[13px] text-white/60 leading-relaxed max-w-sm">
                {description}
              </p>
            </div>

            <div className="flex items-center gap-8 shrink-0">
              <span className="font-mono text-xs tracking-[0.22em] text-[#C5A880]">
                0{activeIdx + 1} <span className="text-white/30">/</span> 0{items.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    title: "Jhamtani Bizone (Gallery)",
                    message:
                      "I would like to view the complete architectural gallery and brochure for Jhamtani Bizone.",
                  })
                }
                className="inline-flex items-center gap-2 pb-1 border-b border-[#C5A880] hover:border-white text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A880] hover:text-white transition-colors cursor-pointer"
              >
                <span>View More</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Center 3D Perspective Gallery Corridor */}
          <div
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden"
            style={{ perspective: "1550px" }}
          >
            {/* Monumental Background Parallax Serif Title */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center whitespace-nowrap overflow-hidden"
            >
              <span
                className="font-serif font-light uppercase text-[9.5vw] tracking-[0.06em] text-white/[0.045] leading-none transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${(1.5 - progress) * 70}px, 0, 0)`,
                }}
              >
                {activeItem.title}
              </span>
            </div>

            {/* 3D Depth Plates */}
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              {items.map((item, idx) => {
                const delta = idx - progress; // 0 = center active, +1 = right wing, -1 = left wing
                const absDelta = Math.abs(delta);
                const isCenter = absDelta < 0.38;

                // Continuous 3D corridor geometry
                const txPct = delta * 116; // horizontal wing offset relative to plate width
                const tz = -absDelta * 260; // push wings backward in 3D depth
                const rotateY = clamp(delta, -1.5, 1.5) * -28; // angle side wings inward toward viewer
                const scale = clamp(1 - absDelta * 0.14, 0.72, 1);
                const opacity = clamp(1 - absDelta * 0.52, 0.12, 1);
                const zIndex = Math.round(50 - absDelta * 10);

                // Subtle interactive tilt applied only to the focal center plate
                const mouseRx = isCenter ? tilt.rx : 0;
                const mouseRy = isCenter ? tilt.ry : 0;

                return (
                  <article
                    key={item.id}
                    onClick={() => {
                      if (isCenter) {
                        setLightboxIdx(idx);
                      } else {
                        scrollToPlate(idx);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (isCenter) setLightboxIdx(idx);
                        else scrollToPlate(idx);
                      }
                    }}
                    aria-label={
                      isCenter
                        ? `Open full-screen view: ${item.title}`
                        : `Bring into focus: ${item.title}`
                    }
                    className="group absolute h-[84%] max-h-[560px] min-h-[280px] aspect-[3/4] cursor-pointer will-change-transform"
                    style={{
                      zIndex,
                      opacity,
                      transform: `translate3d(${txPct}%, 0, ${tz}px) rotateY(${rotateY + mouseRy
                        }deg) rotateX(${mouseRx}deg) scale(${scale})`,
                      transition: "box-shadow 300ms ease, border-color 300ms ease",
                    }}
                  >
                    {/* Architectural Plate Frame — Zero Cropping (3:4 Portrait) */}
                    <div
                      className={`relative w-full h-full overflow-hidden bg-[#191F26] border transition-colors duration-300 ${isCenter
                        ? "border-[#A0725B]/80 shadow-[0_36px_100px_rgba(0,0,0,0.72)]"
                        : "border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.5)] hover:border-[#C5A880]/60"
                        }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        priority={idx === 0}
                        quality={95}
                        sizes="460px"
                        className={`object-cover object-center transition-transform duration-700 ${isCenter ? "group-hover:scale-[1.03]" : ""
                          }`}
                      />

                      {/* Subtle Dark Vignette on Flanking Side Plates Only */}
                      {!isCenter && (
                        <div className="absolute inset-0 bg-[#111622]/35 group-hover:bg-[#111622]/15 transition-colors duration-300" />
                      )}

                      {/* Sharp Architectural Corner Stamps */}
                      <div className="absolute top-0 left-0 bg-[#111622]/85 border-r border-b border-[#C5A880]/30 px-3 py-1.5 font-mono text-[10px] tracking-[0.22em] text-[#C5A880]">
                        0{idx + 1}
                      </div>

                      {isCenter && (
                        <div className="absolute top-0 right-0 bg-[#111622]/85 border-l border-b border-white/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/85 flex items-center gap-1.5 group-hover:bg-[#A0725B] group-hover:text-white transition-colors">
                          <span>Expand</span>
                          <ExpandIcon className="w-3 h-3" />
                        </div>
                      )}

                      <div className="absolute bottom-0 right-0 bg-[#111622]/80 border-l border-t border-white/15 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.22em] text-white/75">
                        {item.disclaimer ?? "Artistic Impression"}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Bottom Architectural Control Bar */}
          <div className="relative z-20 max-w-7xl w-full mx-auto px-8 lg:px-12 py-5 border-t border-white/10 grid grid-cols-12 items-center gap-6 shrink-0">
            {/* Active Artwork Caption */}
            <div className="col-span-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A0725B] block">
                {activeItem.category}
              </span>
              <h3 className="font-serif text-2xl xl:text-[28px] font-light text-white leading-tight mt-0.5">
                {activeItem.title}
              </h3>
            </div>

            {/* Chapter Stepper + Live Scroll Progress Rail */}
            <div className="col-span-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                {items.map((item, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToPlate(idx)}
                      className={`font-mono text-[11px] tracking-widest transition-colors cursor-pointer ${isCurrent
                        ? "text-[#C5A880] font-semibold"
                        : "text-white/40 hover:text-white"
                        }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
              <div className="h-[2px] w-full bg-white/12 overflow-hidden">
                <div
                  className="h-full bg-[#A0725B] origin-left transition-transform duration-100"
                  style={{
                    transform: `scaleX(${Math.max(0.06, progress / (items.length - 1))})`,
                  }}
                />
              </div>
            </div>

            {/* Sharp Square Navigation + Inspect Controls */}
            <div className="col-span-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => scrollToPlate(activeIdx - 1)}
                disabled={activeIdx === 0}
                aria-label="Previous gallery plate"
                className="w-10 h-10 border border-white/20 hover:border-[#A0725B] hover:bg-[#A0725B] text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowLeftIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToPlate(activeIdx + 1)}
                disabled={activeIdx === items.length - 1}
                aria-label="Next gallery plate"
                className="w-10 h-10 border border-white/20 hover:border-[#A0725B] hover:bg-[#A0725B] text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx(activeIdx)}
                className="ml-2 px-4 h-10 border border-[#C5A880]/50 hover:bg-[#A0725B] hover:border-[#A0725B] text-white font-mono text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ExpandIcon className="w-3.5 h-3.5" />
                <span>Full View</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg): Dark Architectural Showcase Stage */}
      <div className="lg:hidden py-16 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="pb-8 border-b border-white/10">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C5A880] mb-2">
            Visual Portfolio
          </p>
          <h2 className="font-serif font-light text-4xl sm:text-5xl text-white leading-tight">
            {heading}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-white/65 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <div
            onClick={() => setLightboxIdx(mobileIdx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightboxIdx(mobileIdx);
              }
            }}
            className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden bg-[#191F26] border border-[#A0725B]/60 cursor-pointer shadow-2xl"
          >
            <Image
              src={items[mobileIdx].image}
              alt={items[mobileIdx].title}
              fill
              quality={92}
              sizes="(min-width: 480px) 448px, 92vw"
              className="object-cover object-center"
            />
            <div className="absolute top-0 left-0 bg-[#111622]/85 border-r border-b border-[#C5A880]/30 px-3 py-1.5 font-mono text-[10px] tracking-[0.22em] text-[#C5A880]">
              0{mobileIdx + 1} / 0{items.length}
            </div>
            <div className="absolute top-0 right-0 bg-[#111622]/85 border-l border-b border-white/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white flex items-center gap-1.5">
              <span>Expand</span>
              <ExpandIcon className="w-3 h-3" />
            </div>
            <div className="absolute bottom-0 right-0 bg-[#111622]/80 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/80">
              {items[mobileIdx].disclaimer ?? "Artistic Impression"}
            </div>
          </div>

          <div className="max-w-md mx-auto flex items-end justify-between gap-4 pt-2 border-t border-white/10">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0725B]">
                {items[mobileIdx].category}
              </span>
              <h3 className="font-serif text-2xl text-white mt-0.5">
                {items[mobileIdx].title}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setMobileIdx((prev) => (prev - 1 + items.length) % items.length)
                }
                aria-label="Previous gallery image"
                className="w-10 h-10 border border-white/20 hover:bg-[#A0725B] text-white flex items-center justify-center cursor-pointer"
              >
                <ArrowLeftIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileIdx((prev) => (prev + 1) % items.length)}
                aria-label="Next gallery image"
                className="w-10 h-10 border border-white/20 hover:bg-[#A0725B] text-white flex items-center justify-center cursor-pointer"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-w-md mx-auto grid grid-cols-4 gap-2">
            {items.map((thumb, idx) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => setMobileIdx(idx)}
                className={`relative aspect-[3/4] overflow-hidden border transition-all cursor-pointer ${idx === mobileIdx
                  ? "border-[#A0725B] opacity-100"
                  : "border-white/15 opacity-45"
                  }`}
              >
                <Image
                  src={thumb.image}
                  alt={thumb.title}
                  fill
                  sizes="100px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          <div className="max-w-md mx-auto pt-4 flex justify-end">
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry({
                  title: "Jhamtani Bizone (Gallery)",
                  message:
                    "I would like to view the complete architectural gallery and brochure for Jhamtani Bizone.",
                })
              }
              className="inline-flex items-center gap-2 pb-1 border-b border-[#C5A880] text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A880] cursor-pointer"
            >
              <span>View More</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Viewport Architectural Lightbox Modal (Sharp Corners, Always-Visible Close & Scroll Controls) */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen gallery preview: ${items[lightboxIdx].title}`}
          onClick={() => setLightboxIdx(null)}
          onWheel={handleWheel}
          className="fixed inset-0 z-[150] h-dvh w-screen bg-[#111622]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 lg:p-8"
        >
          {/* Always-Visible Top Bar with Close Button */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-white/15 shrink-0"
          >
            <div className="min-w-0">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C5A880] block">
                0{lightboxIdx + 1} / 0{items.length} — {items[lightboxIdx].category}
              </span>
              <h3 className="font-serif text-xl sm:text-3xl font-light text-white truncate mt-0.5">
                {items[lightboxIdx].title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close full image"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 hover:border-[#A0725B] hover:bg-[#A0725B] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer shrink-0"
            >
              <CloseIcon className="w-4 h-4" />
              <span>Close</span>
            </button>
          </div>

          {/* Full Image Stage with Floating Left/Right Scroll Buttons */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 min-h-0 max-w-6xl w-full mx-auto my-4 overflow-hidden bg-[#0B0F16] border border-white/15 flex items-center justify-center"
          >
            <Image
              src={items[lightboxIdx].image}
              alt={items[lightboxIdx].title}
              fill
              quality={95}
              sizes="95vw"
              className="object-contain p-2 sm:p-4"
            />

            {/* Left Scroll Button */}
            <button
              type="button"
              onClick={goPrevLightbox}
              aria-label="Scroll to previous image"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 bg-[#111622]/85 hover:bg-[#A0725B] border border-white/25 hover:border-[#A0725B] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>

            {/* Right Scroll Button */}
            <button
              type="button"
              onClick={goNextLightbox}
              aria-label="Scroll to next image"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 bg-[#111622]/85 hover:bg-[#A0725B] border border-white/25 hover:border-[#A0725B] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRightIcon className="w-5 h-5" />
            </button>

            <span className="absolute bottom-0 right-0 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 bg-[#111622]/85 border-l border-t border-white/15 px-3 py-1">
              {items[lightboxIdx].disclaimer ?? "Artistic Impression"}
            </span>
          </div>

          {/* Always-Visible Bottom Scroll Bar & Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 shrink-0"
          >
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
              {items.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`View ${thumb.title}`}
                  className={`relative w-12 h-14 overflow-hidden border transition-all cursor-pointer shrink-0 ${idx === lightboxIdx
                    ? "border-[#A0725B] opacity-100"
                    : "border-white/20 opacity-50 hover:opacity-85"
                    }`}
                >
                  <Image
                    src={thumb.image}
                    alt={thumb.title}
                    fill
                    sizes="60px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={goPrevLightbox}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-[#A0725B] hover:bg-[#A0725B] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={goNextLightbox}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-[#A0725B] hover:bg-[#A0725B] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
