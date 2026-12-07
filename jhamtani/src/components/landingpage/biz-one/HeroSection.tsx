"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { BIZONE_DATA } from "@/components/landingpage/biz-one/data/bizOneData";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  DownloadIcon,
  FileTextIcon,
  MapPinIcon,
  PlayIcon,
  ShieldCheckIcon,
} from "./Icons";

interface HeroSectionProps {
  onOpenEnquiry: (context?: { title?: string; preference?: string; message?: string }) => void;
  onOpenVideo: () => void;
}

export default function HeroSection({ onOpenEnquiry, onOpenVideo }: HeroSectionProps) {
  const slides = BIZONE_DATA.hero.slides;
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [activeSlide, nextSlide]);

  return (
    <section
      id="top"
      className="relative pt-10 pb-14 lg:pb-20 bg-[#fff] overflow-hidden border-b border-[#191F26]/10"
    >
      {/* Subtle architectural warm brass radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#A0725B]/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Top Meta Strip */}


        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative & Actions Column */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Project Brand Lockup */}


            <h1 className="font-serif font-light text-[44px] sm:text-[56px] xl:text-[64px] leading-[1.03] tracking-tight text-[#191F26]">
              {BIZONE_DATA.hero.headlineLine1}{" "}
              <span className="block italic font-normal text-[#A0725B] mt-1">
                {BIZONE_DATA.hero.headlineLine2}
              </span>
            </h1>

            <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-[#4B525B] font-normal max-w-xl">
              {BIZONE_DATA.hero.description}
            </p>

            {/* Primary CTA Stack */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    title: "Download Brochure",
                    message:
                      "I am interested in Download Brochure for Jhamtani Bizone (Kokane Chowk, Pimple Saudagar).",
                  })
                }
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#191F26] hover:bg-[#252D37] text-[#fff] text-xs font-semibold uppercase tracking-wider transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <DownloadIcon className="w-4 h-4 text-[#C5A880]" />
                <span>Download Brochure</span>
              </button>

              {/* <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    title: "Get Cost Sheet",
                    message:
                      "I am interested in Get Cost Sheet for Jhamtani Bizone (Kokane Chowk, Pimple Saudagar).",
                  })
                }
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-white hover:bg-[#F2EFE9] border border-[#191F26]/20 text-[#191F26] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
              >
                <FileTextIcon className="w-4 h-4 text-[#A0725B]" />
                <span>Get Cost Sheet</span>
              </button> */}

              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    title: "Schedule a Site Visit",
                    message:
                      "I am interested in Schedule a Site Visit for Jhamtani Bizone (Kokane Chowk, Pimple Saudagar).",
                  })
                }
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#A0725B]/15 hover:bg-[#A0725B] border border-[#A0725B]/40 text-[#191F26] hover:text-[#111622] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Schedule a Site Visit</span>
              </button>
            </div>

            {/* Key Architectural Specs Strip */}
           
          </div>

          {/* Right Framed Architectural Slider Column */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden bg-[#191F26]  ">
              {/* Responsive Hero Visual Viewport */}
              <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[16/11] w-full overflow-hidden">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-1000 ease-out ${isActive
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-105 z-0 pointer-events-none"
                        }`}
                    >
                      <div className="block sm:hidden relative w-full h-full">
                        <Image
                          src={slide.mobile}
                          alt={slide.title}
                          fill
                          priority={idx === 0}
                          quality={90}
                          sizes="(max-width: 639px) 92vw, 1px"
                          className="object-cover"
                        />
                      </div>
                      <div className="hidden sm:block lg:hidden relative w-full h-full">
                        <Image
                          src={slide.tablet}
                          alt={slide.title}
                          fill
                          priority={idx === 0}
                          quality={90}
                          sizes="(max-width: 1023px) 92vw, 1px"
                          className="object-cover"
                        />
                      </div>
                      <div className="hidden lg:block relative w-full h-full">
                        <Image
                          src={slide.desktop}
                          alt={slide.title}
                          fill
                          priority={idx === 0}
                          quality={90}
                          sizes="(min-width: 1024px) 58vw, 1px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  );
                })}

                {/* Editorial Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111622]/80 via-transparent to-[#111622]/25 z-20 pointer-events-none" />

                {/* Top Floating Video Button + Slide Tag */}
                <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between gap-3">
                  {/* <span className="px-3.5 py-1.5 rounded-full bg-[#111622]/70 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-[0.16em] text-[#C5A880]">
                    {slides[activeSlide].tag}
                  </span> */}

                  <button
                    type="button"
                    onClick={onOpenVideo}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-[#191F26] text-xs font-semibold shadow-lg transition-transform hover:scale-105 cursor-pointer"
                  >
                    <PlayIcon className="w-3 h-3 text-[#A0725B]" />
                    <span>Watch Commercial Film</span>
                  </button>
                </div>

                {/* Vertical Artistic Impression Label */}
                <div
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 z-30 pointer-events-none select-none"
                  style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-white/65">
                    Artistic Impression
                  </span>
                </div>

                {/* Bottom Controls Bar inside Frame */}
                <div className="absolute bottom-0 inset-x-0 z-30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-[#C5A880] font-mono uppercase tracking-wider">
                      <MapPinIcon className="w-3.5 h-3.5" />
                      <span>Pimple Saudagar • Rahatani, Pune</span>
                    </div>
                    <p className="font-serif text-xl sm:text-2xl text-white font-light leading-tight">
                      {slides[activeSlide].title}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs text-white/70">
                      0{activeSlide + 1} / 0{slides.length}
                    </span>
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous hero slide"
                      className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#A0725B] text-white hover:text-[#111622] border border-white/25 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeftIcon className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next hero slide"
                      className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#A0725B] text-white hover:text-[#111622] border border-white/25 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Slide Progress Strip */}
              <div className="grid grid-cols-2 bg-[#111622] p-2 gap-2">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className="text-left px-3 py-2 rounded-lg transition-colors hover:bg-white/5 cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                        <span className={isActive ? "text-[#C5A880]" : "text-white/45"}>
                          0{idx + 1}. {slide.tag}
                        </span>
                      </div>
                      <div className="h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
                        {isActive && (
                          <div
                            key={`bar-${activeSlide}`}
                            className="h-full w-full bg-[#A0725B] animate-progress-fill"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
